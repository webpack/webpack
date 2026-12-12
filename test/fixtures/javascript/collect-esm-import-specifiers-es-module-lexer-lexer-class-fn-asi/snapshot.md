## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,20] ;[20,21] import[21,27] }[27,28] name[28,29] ([29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ClassDeclaration[0,28]
    id: Identifier[6,7] name="a"
    body: ClassBody[7,28]
      body[0]: PropertyDefinition[8,21]
        key: Identifier[8,20] name="friendlyName"
      body[1]: PropertyDefinition[21,27]
        key: Identifier[21,27] name="import"
  body[1]: ExpressionStatement[28,32]
    expression: CallExpression[28,31]
      callee: Identifier[28,29] name="n"
```

## prints {"mode":"beautify"}: code

```
class a {
  friendlyName;
  import;
}
n();
```

## prints {"mode":"minify"}: code

```
class a{friendlyName;import}n();
```

## prints {"mode":"copy"}: code

```
class a{friendlyName;import}n();
```
