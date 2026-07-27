import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Answer content is required'],
    },
    votes: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        value: {
          type: Number,
          enum: [1, -1],
        },
      },
    ],
    isAccepted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

answerSchema.virtual('voteCount').get(function () {
  if (!this.votes) return 0;
  return this.votes.reduce((total, vote) => total + vote.value, 0);
});

answerSchema.index({ question: 1, createdAt: -1 });

const Answer = mongoose.model('Answer', answerSchema);
export default Answer;
