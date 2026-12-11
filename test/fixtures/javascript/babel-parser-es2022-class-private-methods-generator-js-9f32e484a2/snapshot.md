## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] *[16,17] privateId[17,22|18,22]="evil" ([22,23] )[23,24] {[25,26] name[31,36] name[37,46] ([46,47] )[47,48] ;[48,49] }[52,53] }[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ClassDeclaration[0,55]
    id: Identifier[6,11] name="Hotel"
    body: ClassBody[12,55]
      body: MethodDefinition[16,53] kind="method"
        key: PrivateIdentifier[17,22] name="evil"
        value: FunctionExpression[22,53] generator
          body: BlockStatement[25,53]
            body: ExpressionStatement[31,49]
              expression: YieldExpression[31,48]
                argument: CallExpression[37,48]
                  callee: Identifier[37,46] name="notReally"
```

## prints {"mode":"beautify"}: code

```
class Hotel {
  * #evil() {
    yield notReally();
  }
}
```

## prints {"mode":"minify"}: code

```
class Hotel{*#evil(){yield notReally()}}
```

## prints {"mode":"copy"}: code

```
class Hotel {
  *#evil() {
    yield notReally();
  }
}

```
