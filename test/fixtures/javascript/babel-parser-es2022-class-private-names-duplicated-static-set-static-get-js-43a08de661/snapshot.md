## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] name[26,27] )[27,28] {[29,30] }[30,31] name[34,40] name[41,44] privateId[45,47|46,47]="x" ([47,48] )[48,49] {[50,51] }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ClassDeclaration[0,54]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,54]
      body[0]: MethodDefinition[12,31] static kind="set"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,31]
          params: Identifier[26,27] name="_"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[34,52] static kind="get"
        key: PrivateIdentifier[45,47] name="x"
        value: FunctionExpression[47,52]
          body: BlockStatement[50,52]
```

## prints {"mode":"beautify"}: code

```
class A {
  static set #x(_) {}
  static get #x() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static set#x(_){}static get#x(){}}
```
