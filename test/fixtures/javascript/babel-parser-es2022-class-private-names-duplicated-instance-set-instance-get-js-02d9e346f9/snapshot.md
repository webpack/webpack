## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] name[19,20] )[20,21] {[22,23] }[23,24] name[27,30] privateId[31,33|32,33]="x" ([33,34] )[34,35] {[36,37] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,40]
      body[0]: MethodDefinition[12,24] kind="set"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,24]
          params: Identifier[19,20] name="_"
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[27,38] kind="get"
        key: PrivateIdentifier[31,33] name="x"
        value: FunctionExpression[33,38]
          body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
class A {
  set #x(_) {}
  get #x() {}
}
```

## prints {"mode":"minify"}: code

```
class A{set#x(_){}get#x(){}}
```
