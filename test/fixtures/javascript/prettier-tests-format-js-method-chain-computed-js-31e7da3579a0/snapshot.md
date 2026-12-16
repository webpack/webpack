## tokenizes: tokens

```
name[0,4] ([4,5] regexp[5,11|6,10]=/test/ )[11,12] .[15,16] name[16,27] ([27,28] string[28,36|29,35]="Accept" ,[36,37] string[38,56|39,55]="application/json" )[56,57] [[60,61] name[61,75] ([75,76] name[76,82] )[82,83] ][83,84] ([84,85] string[85,91|86,90]="/foo" )[91,92] .[95,96] name[96,101] ([101,102] num[102,105] ,[105,106] {[107,108] name[113,116] :[116,117] string[118,123|119,122]="bar" ,[123,124] }[127,128] )[128,129] ;[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: ExpressionStatement[0,130]
    expression: CallExpression[0,129]
      callee: MemberExpression[0,101]
        object: CallExpression[0,92]
          callee: MemberExpression[0,84] computed
            object: CallExpression[0,57]
              callee: MemberExpression[0,27]
                object: CallExpression[0,12]
                  callee: Identifier[0,4] name="nock"
                  arguments: Literal[5,11] raw="/test/"
                property: Identifier[16,27] name="matchHeader"
              arguments[0]: Literal[28,36] value="Accept" raw="'Accept'"
              arguments[1]: Literal[38,56] value="application/json" raw="'application/json'"
            property: CallExpression[61,83]
              callee: Identifier[61,75] name="httpMethodNock"
              arguments: Identifier[76,82] name="method"
          arguments: Literal[85,91] value="/foo" raw="'/foo'"
        property: Identifier[96,101] name="reply"
      arguments[0]: Literal[102,105] value=200 raw="200"
      arguments[1]: ObjectExpression[107,128]
        properties: Property[113,123] kind="init"
          key: Identifier[113,116] name="foo"
          value: Literal[118,123] value="bar" raw="'bar'"
```

## prints {"mode":"beautify"}: code

```
nock(/test/).matchHeader("Accept", "application/json")[httpMethodNock(method)](
  "/foo"
)
  .reply(200, {
  foo: "bar",
});
```

## prints {"mode":"minify"}: code

```
nock(/test/).matchHeader("Accept","application/json")[httpMethodNock(method)]("/foo").reply(200,{foo:"bar"});
```

## prints {"mode":"copy"}: code

```
nock(/test/)
  .matchHeader('Accept', 'application/json')
  [httpMethodNock(method)]('/foo')
  .reply(200, {
    foo: 'bar',
  });

```
