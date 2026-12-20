## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] name[16,19] privateId[20,25|21,25]="evil" ([25,26] )[26,27] {[28,29] return[34,40] name[41,45] ([45,46] )[46,47] ;[47,48] }[51,52] name[55,58] privateId[59,64|60,64]="evil" ([64,65] name[65,66] )[66,67] {[68,69] return[74,80] name[81,89] ([89,90] name[90,91] )[91,92] ;[92,93] }[96,97] }[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: ClassDeclaration[0,99]
    id: Identifier[6,11] name="Hotel"
    body: ClassBody[12,99]
      body[0]: MethodDefinition[16,52] kind="get"
        key: PrivateIdentifier[20,25] name="evil"
        value: FunctionExpression[25,52]
          body: BlockStatement[28,52]
            body: ReturnStatement[34,48]
              argument: CallExpression[41,47]
                callee: Identifier[41,45] name="ohNo"
      body[1]: MethodDefinition[55,97] kind="set"
        key: PrivateIdentifier[59,64] name="evil"
        value: FunctionExpression[64,97]
          params: Identifier[65,66] name="x"
          body: BlockStatement[68,97]
            body: ReturnStatement[74,93]
              argument: CallExpression[81,92]
                callee: Identifier[81,89] name="makeEvil"
                arguments: Identifier[90,91] name="x"
```

## prints {"mode":"beautify"}: code

```
class Hotel {
  get #evil() {
    return ohNo();
  }
  set #evil(x) {
    return makeEvil(x);
  }
}
```

## prints {"mode":"minify"}: code

```
class Hotel{get#evil(){return ohNo()}set#evil(x){return makeEvil(x)}}
```

## prints {"mode":"copy"}: code

```
class Hotel {
  get #evil() {
    return ohNo();
  }
  set #evil(x) {
    return makeEvil(x);
  }
}

```
