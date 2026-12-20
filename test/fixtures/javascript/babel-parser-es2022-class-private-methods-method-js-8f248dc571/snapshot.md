## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] privateId[16,26|17,26]="getBanned" ([26,27] )[27,28] {[29,30] return[35,41] name[42,55] ([55,56] )[56,57] ;[57,58] }[61,62] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ClassDeclaration[0,64]
    id: Identifier[6,11] name="Hotel"
    body: ClassBody[12,64]
      body: MethodDefinition[16,62] kind="method"
        key: PrivateIdentifier[16,26] name="getBanned"
        value: FunctionExpression[26,62]
          body: BlockStatement[29,62]
            body: ReturnStatement[35,58]
              argument: CallExpression[42,57]
                callee: Identifier[42,55] name="violentPeople"
```

## prints {"mode":"beautify"}: code

```
class Hotel {
  #getBanned() {
    return violentPeople();
  }
}
```

## prints {"mode":"minify"}: code

```
class Hotel{#getBanned(){return violentPeople()}}
```

## prints {"mode":"copy"}: code

```
class Hotel {
  #getBanned() {
    return violentPeople();
  }
}

```
