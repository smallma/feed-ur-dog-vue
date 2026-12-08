import { reactive } from 'vue'
import {
  compile,
  createCoreContext,
  fallbackWithLocaleChain,
  registerMessageCompiler,
  resolveValue,
  translate
} from '@intlify/core-base'
import TW from './tw.yml'
import EN from './en.yml'

registerMessageCompiler(compile)

const context = createCoreContext({
  locale: 'tw',
  fallbackLocale: 'tw',
  messages: { tw: { message: TW }, en: { message: EN } },
  localeFallbacker: fallbackWithLocaleChain,
  messageResolver: resolveValue
})

const i18n = reactive({
  locale: 'tw',
  t(key) {
    return translate(context, key, { locale: i18n.locale })
  }
})


export default i18n
