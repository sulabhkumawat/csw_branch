import {defineType, defineField, defineArrayMember} from 'sanity'

export const connectPage = defineType({
  name: 'connectPage',
  title: 'Connect Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'subheadline', title: 'Sub-headline', type: 'text'},
        {name: 'image', title: 'Hero Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'contactCategories',
      title: 'Contact Categories',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'icon', title: 'Icon (Material Symbol)', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'email', title: 'Email', type: 'email'},
            {name: 'label', title: 'Email Label', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'email'}},
        }),
      ],
    }),
    defineField({
      name: 'formHeadline',
      title: 'Form Headline',
      type: 'string',
      initialValue: 'Send a Message',
    }),
    defineField({
      name: 'formSubheadline',
      title: 'Form Sub-headline',
      type: 'text',
    }),
    defineField({
      name: 'parallaxImage',
      title: 'Parallax Break Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Connect'})},
})
