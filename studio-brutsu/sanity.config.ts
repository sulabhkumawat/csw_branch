import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Chitra Shukla — Studio',

  projectId: 'kzexi2jq',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.listItem()
              .title('Home Page')
              .id('homePage')
              .child(S.document().schemaType('homePage').documentId('homePage')),
            S.listItem()
              .title('The Human Side')
              .id('theHumanSide')
              .child(S.document().schemaType('theHumanSide').documentId('theHumanSide')),
            S.listItem()
              .title('Service & Spirituality')
              .id('serviceAndSpirituality')
              .child(
                S.document()
                  .schemaType('serviceAndSpirituality')
                  .documentId('serviceAndSpirituality'),
              ),
            S.listItem()
              .title('VC Cine Creations')
              .id('vcCineCreations')
              .child(
                S.document().schemaType('vcCineCreations').documentId('vcCineCreations'),
              ),
            S.listItem()
              .title('Cinema / Filmography')
              .id('cinemaPage')
              .child(S.document().schemaType('cinemaPage').documentId('cinemaPage')),
            S.listItem()
              .title('My Journey')
              .id('myJourney')
              .child(S.document().schemaType('myJourney').documentId('myJourney')),
            S.listItem()
              .title('Gallery')
              .id('galleryPage')
              .child(S.document().schemaType('galleryPage').documentId('galleryPage')),
            S.listItem()
              .title('Media & Press')
              .id('mediaAndPress')
              .child(S.document().schemaType('mediaAndPress').documentId('mediaAndPress')),
            S.listItem()
              .title('Connect')
              .id('connectPage')
              .child(S.document().schemaType('connectPage').documentId('connectPage')),
            S.listItem()
              .title('Video Experience')
              .id('videoExperience')
              .child(
                S.document().schemaType('videoExperience').documentId('videoExperience'),
              ),
            S.listItem()
              .title('World of Chitra')
              .id('worldOfChitra')
              .child(S.document().schemaType('worldOfChitra').documentId('worldOfChitra')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
