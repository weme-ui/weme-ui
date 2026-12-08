# 显示名称 Schema

```txt
registry.schema.json#/properties/items/items/properties/title
```

用于界面与文档展示的友好名称；省略时回退为 name。

| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [registry.schema.json\*](../../website/public/registry.schema.json "open original schema") |

## title Type

`string` ([显示名称](registry-properties-items-registry-item-properties-显示名称.md))

## title Constraints

**minimum length**: the minimum number of characters for this string is: `1`

## title Examples

```json
"Button"
```

```json
"Use Toggle"
```
