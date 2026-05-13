import {defineType, defineField, defineArrayMember} from 'sanity'

export const galleryPage = defineType({
  name: 'galleryPage',
  title: 'Gallery',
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
      ],
    }),
    defineField({
      name: 'categories',
      title: 'Filter Categories',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      initialValue: ['All', 'Editorial', 'Cinema', 'Events', 'Philanthropy', 'Behind the Scenes', 'Personal'],
    }),
    defineField({
      name: 'images',
      title: 'Gallery Images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
            {name: 'alt', title: 'Alt Text', type: 'string'},
            {name: 'category', title: 'Category', type: 'string'},
            {name: 'caption', title: 'Caption', type: 'string'},
            {
              name: 'size',
              title: 'Display Size',
              type: 'string',
              options: {list: ['small', 'medium', 'large', 'tall', 'wide']},
              initialValue: 'medium',
            },
          ],
          preview: {select: {title: 'alt', subtitle: 'category', media: 'image'}},
        }),
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Gallery'})},
})
