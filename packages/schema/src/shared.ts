import * as v from 'valibot'

/**
 * 字符串, 并去除空格
 *
 * @category Schema
 */
export const TrimmedString = v.pipe(v.string(), v.trim())

/**
 * 非空字符串, 并去除空格
 *
 * @category Schema
 */
export const NonEmptyTrimmedString = v.pipe(v.string(), v.trim(), v.nonEmpty())

/**
 * 去除空格的 URL 字符串
 *
 * @category Schema
 */
export const TrimmedURLString = v.pipe(v.string(), v.url(), v.trim())

/**
 * 主题颜色别名映射
 *
 * @category Schema
 */
export const ThemeColorAliasMap = v.record(
  v.pipe(NonEmptyTrimmedString, v.toLowerCase()),
  NonEmptyTrimmedString,
)

/**
 * CSS 变量
 *
 * @category Schema
 */
export const CSSVariables = v.record(
  v.pipe(NonEmptyTrimmedString, v.toLowerCase()),
  v.record(v.pipe(NonEmptyTrimmedString, v.toLowerCase()), NonEmptyTrimmedString),
)
