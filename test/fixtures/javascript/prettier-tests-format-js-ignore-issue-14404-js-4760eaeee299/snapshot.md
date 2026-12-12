## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] ([23,24] comment[28,46|30,46|28,30]// comment[50,54|52,54|50,52]// name[56,61] name[62,67] ([67,68] )[68,69] )[70,71] .[71,72] name[72,76] }[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,78] async
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,78]
      body: ExpressionStatement[23,76]
        expression: MemberExpression[23,76]
          object: AwaitExpression[56,69]
            argument: CallExpression[62,69]
              callee: Identifier[62,67] name="thing"
          property: Identifier[72,76] name="blah"
```

## prints {"mode":"beautify"}: code

```
async function foo() {
  (await thing()).blah;
}
```

## prints {"mode":"minify"}: code

```
async function foo(){(await thing()).blah}
```

## prints {"mode":"copy"}: code

```
async function foo() {
(
  	// prettier-ignore
  	// b
	await thing()
).blah
}

```
