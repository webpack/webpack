## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] name[16,21] privateId[22,27|23,27]="evil" ([27,28] )[28,29] {[30,31] name[36,41] name[42,51] ([51,52] )[52,53] ;[53,54] }[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ClassDeclaration[0,60]
    id: Identifier[6,11] name="Hotel"
    body: ClassBody[12,60]
      body: MethodDefinition[16,58] kind="method"
        key: PrivateIdentifier[22,27] name="evil"
        value: FunctionExpression[27,58] async
          body: BlockStatement[30,58]
            body: ExpressionStatement[36,54]
              expression: AwaitExpression[36,53]
                argument: CallExpression[42,53]
                  callee: Identifier[42,51] name="notReally"
```

## prints {"mode":"beautify"}: code

```
class Hotel {
  async #evil() {
    await notReally();
  }
}
```

## prints {"mode":"minify"}: code

```
class Hotel{async#evil(){await notReally()}}
```

## prints {"mode":"copy"}: code

```
class Hotel {
  async #evil() {
    await notReally();
  }
}

```
