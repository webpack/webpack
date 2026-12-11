## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] ([11,12] string[12,87|13,86]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[87,88] import[89,95] .[95,96] name[96,100] ([100,101] comment[104,114|106,114|104,106]// string[117,192|118,191]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body[0]: ExpressionStatement[0,88]
    expression: CallExpression[0,88]
      callee: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="sync"
      arguments: Literal[12,87] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[1]: ExpressionStatement[89,194]
    expression: CallExpression[89,194]
      callee: MetaProperty[89,100]
        meta: Identifier[89,95] name="import"
        property: Identifier[96,100] name="sync"
      arguments: Literal[117,192] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
```

## parses: errors

```
warning[7,11]:unsupported-meta-property warning[96,100]:unsupported-meta-property
```

## prints {"mode":"beautify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
