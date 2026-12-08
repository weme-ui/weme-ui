# Schema Schema

```txt
lockfile.schema.json#/properties/$schema
```

用于校验该项目锁定文件的 JSON Schema URL。编辑器与工具链据此提供补全与校验。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [lockfile.schema.json\*](../../website/public/lockfile.schema.json "open original schema") |

## $schema Type

`string` ([Schema](lockfile-properties-schema.md))

## $schema Constraints

**URI**: the string must be a URI, according to [RFC 3986](https://tools.ietf.org/html/rfc3986 "check the specification")

## $schema Default Value

The default value is:

```json
"https://weme-ui.github.io/weme-ui/lockfile.schema.json"
```

## $schema Examples

```json
"https://weme-ui.github.io/weme-ui/lockfile.schema.json"
```
