## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] ,[16,17] name[18,24] )[24,25] {[26,27] name[29,36] .[36,37] name[37,40] ([40,41] name[41,46] ([46,47] name[47,54] .[54,55] name[55,58] ([58,59] num[59,60] )[60,61] )[61,62] ,[62,63] name[64,70] ([70,71] name[71,78] .[78,79] name[79,82] ([82,83] num[83,84] )[84,85] )[85,86] )[86,87] ;[87,88] }[89,90] )[90,91] ([91,92] ([92,93] )[93,94] =>[95,97] num[98,99] ,[99,100] ([101,102] )[102,103] =>[104,106] num[107,108] )[108,109] ;[109,110] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body: ExpressionStatement[0,110]
    expression: CallExpression[0,109]
      callee: FunctionExpression[1,90]
        params[0]: Identifier[11,16] name="first"
        params[1]: Identifier[18,24] name="second"
        body: BlockStatement[26,90]
          body: ExpressionStatement[29,88]
            expression: CallExpression[29,87]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments[0]: CallExpression[41,62]
                callee: Identifier[41,46] name="first"
                arguments: CallExpression[47,61]
                  callee: MemberExpression[47,58]
                    object: Identifier[47,54] name="console"
                    property: Identifier[55,58] name="log"
                  arguments: Literal[59,60] value=1 raw="1"
              arguments[1]: CallExpression[64,86]
                callee: Identifier[64,70] name="second"
                arguments: CallExpression[71,85]
                  callee: MemberExpression[71,82]
                    object: Identifier[71,78] name="console"
                    property: Identifier[79,82] name="log"
                  arguments: Literal[83,84] value=2 raw="2"
      arguments[0]: ArrowFunctionExpression[92,99] expression
        body: Literal[98,99] value=1 raw="1"
      arguments[1]: ArrowFunctionExpression[101,108] expression
        body: Literal[107,108] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function (first, second) {
    console.log(first(console.log(1)), second(console.log(2)));
  }
)(() => 1, () => 2);
```

## prints {"mode":"minify"}: code

```
(function(first,second){console.log(first(console.log(1)),second(console.log(2)))})(()=>1,()=>2);
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log((console.log(1),1),(console.log(2),2));
```

## prints {"mode":"copy"}: code

```
(function (first, second) {
	console.log(first(console.log(1)), second(console.log(2)));
})(() => 1, () => 2);

```
