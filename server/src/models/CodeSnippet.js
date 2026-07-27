import mongoose from 'mongoose';

const codeSnippetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Snippet title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    language: {
      type: String,
      required: [true, 'Programming language is required'],
      enum: [
        'javascript',
        'typescript',
        'python',
        'java',
        'dart',
        'cpp',
        'csharp',
        'go',
        'rust',
        'ruby',
        'php',
        'swift',
        'kotlin',
        'html',
        'css',
        'sql',
        'bash',
        'other',
      ],
    },
    code: {
      type: String,
      required: [true, 'Code content is required'],
      maxlength: [50000, 'Code cannot exceed 50000 characters'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

codeSnippetSchema.virtual('likeCount').get(function () {
  return this.likes ? this.likes.length : 0;
});

codeSnippetSchema.index({ title: 'text', description: 'text', tags: 'text' });
codeSnippetSchema.index({ author: 1 });
codeSnippetSchema.index({ language: 1 });

const CodeSnippet = mongoose.model('CodeSnippet', codeSnippetSchema);
export default CodeSnippet;
