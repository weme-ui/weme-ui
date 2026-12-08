# Issues Schema

```txt
registry.schema.json#/properties/issues
```

用于反馈该 registry 问题的 issue 跟踪地址。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## issues Type

`string` ([Issues](registry-properties-issues.md))

## issues Constraints

**minimum length**: the minimum number of characters for this string is: `1`

## issues Examples

```json
"https://github.com/weme-ui/slim/issues"
```
