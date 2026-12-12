## tokenizes: tokens

```
if[0,2] ([3,4] true[7,11] comment[14,89|16,89|14,16]// comment[92,122|94,122|92,94]// &&[125,127] name[128,135] .[135,136] name[136,143] .[143,144] name[144,151] ?.[151,153] name[153,157] )[158,159] {[160,161] name[164,172] ([172,173] )[173,174] ;[174,175] }[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body: IfStatement[0,177]
    test: LogicalExpression[7,157] operator="&&"
      left: Literal[7,11] value=true raw="true"
      right: ChainExpression[128,157]
        expression: MemberExpression[128,157] optional
          object: MemberExpression[128,151]
            object: MemberExpression[128,143]
              object: Identifier[128,135] name="flibble"
              property: Identifier[136,143] name="blibble"
            property: Identifier[144,151] name="blobble"
          property: Identifier[153,157] name="bloo"
    consequent: BlockStatement[160,177]
      body: ExpressionStatement[164,175]
        expression: CallExpression[164,174]
          callee: Identifier[164,172] name="doThings"
```

## prints {"mode":"beautify"}: code

```
if (true && flibble.blibble.blobble?.bloo) {
  doThings();
}
```

## prints {"mode":"minify"}: code

```
if(true&&flibble.blibble.blobble?.bloo){doThings()}
```

## prints {"mode":"copy"}: code

```
if (
  true
  // This is a really complicated part of the condition, so we need a big ol'
  // comment here to explain it.
  && flibble.blibble.blobble?.bloo
) {
  doThings();
}

```
