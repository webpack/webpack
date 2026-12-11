## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] )[19,20] {[21,22] }[22,23] name[26,29] privateId[30,32|31,32]="x" ([32,33] name[33,34] )[34,35] {[36,37] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,40]
      body[0]: MethodDefinition[12,23] kind="get"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[26,38] kind="set"
        key: PrivateIdentifier[30,32] name="x"
        value: FunctionExpression[32,38]
          params: Identifier[33,34] name="_"
          body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
class A {
  get #x() {}
  set #x(_) {}
}
```

## prints {"mode":"minify"}: code

```
class A{get#x(){}set#x(_){}}
```
