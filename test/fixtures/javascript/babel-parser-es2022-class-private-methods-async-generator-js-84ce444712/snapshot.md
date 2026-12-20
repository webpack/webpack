## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,19] *[19,20] privateId[21,31|22,31]="readLines" ([31,32] name[32,36] )[36,37] {[38,39] name[44,47] name[48,52] =[53,54] name[55,60] name[61,69] ([69,70] name[70,74] )[74,75] ;[75,76] try[82,85] {[86,87] while[94,99] ([100,101] !/~[101,102] name[102,106] .[106,107] name[107,110] )[110,111] {[112,113] name[122,127] name[128,133] name[134,138] .[138,139] name[139,147] ([147,148] )[148,149] ;[149,150] }[157,158] }[163,164] finally[165,172] {[173,174] name[181,186] name[187,191] .[191,192] name[192,197] ([197,198] )[198,199] ;[199,200] }[205,206] }[209,210] }[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body: ClassDeclaration[0,212]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,212]
      body: MethodDefinition[14,210] kind="method"
        key: PrivateIdentifier[21,31] name="readLines"
        value: FunctionExpression[31,210] generator async
          params: Identifier[32,36] name="path"
          body: BlockStatement[38,210]
            body[0]: VariableDeclaration[44,76] kind="let"
              declarations: VariableDeclarator[48,75]
                id: Identifier[48,52] name="file"
                init: AwaitExpression[55,75]
                  argument: CallExpression[61,75]
                    callee: Identifier[61,69] name="fileOpen"
                    arguments: Identifier[70,74] name="path"
            body[1]: TryStatement[82,206]
              block: BlockStatement[86,164]
                body: WhileStatement[94,158]
                  test: UnaryExpression[101,110] prefix operator="!"
                    argument: MemberExpression[102,110]
                      object: Identifier[102,106] name="file"
                      property: Identifier[107,110] name="EOF"
                  body: BlockStatement[112,158]
                    body: ExpressionStatement[122,150]
                      expression: YieldExpression[122,149]
                        argument: AwaitExpression[128,149]
                          argument: CallExpression[134,149]
                            callee: MemberExpression[134,147]
                              object: Identifier[134,138] name="file"
                              property: Identifier[139,147] name="readLine"
              finalizer: BlockStatement[173,206]
                body: ExpressionStatement[181,200]
                  expression: AwaitExpression[181,199]
                    argument: CallExpression[187,199]
                      callee: MemberExpression[187,197]
                        object: Identifier[187,191] name="file"
                        property: Identifier[192,197] name="close"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  async* #readLines(path) {
    let file = await fileOpen(path);

    try {
      while (!file.EOF) {
        yield await file.readLine();
      }
    } finally {
      await file.close();
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{async*#readLines(path){let file=await fileOpen(path);try{while(!file.EOF){yield await file.readLine()}}finally{await file.close()}}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  async* #readLines(path) {
    let file = await fileOpen(path);

    try {
      while (!file.EOF) {
        yield await file.readLine();
      }
    } finally {
      await file.close();
    }
  }
}

```
