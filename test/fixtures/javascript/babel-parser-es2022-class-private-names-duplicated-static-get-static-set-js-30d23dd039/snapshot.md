## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] )[26,27] {[28,29] }[29,30] name[33,39] name[40,43] privateId[44,46|45,46]="x" ([46,47] name[47,48] )[48,49] {[50,51] }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ClassDeclaration[0,54]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,54]
      body[0]: MethodDefinition[12,30] static kind="get"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: MethodDefinition[33,52] static kind="set"
        key: PrivateIdentifier[44,46] name="x"
        value: FunctionExpression[46,52]
          params: Identifier[47,48] name="_"
          body: BlockStatement[50,52]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get #x() {}
  static set #x(_) {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get#x(){}static set#x(_){}}
```
