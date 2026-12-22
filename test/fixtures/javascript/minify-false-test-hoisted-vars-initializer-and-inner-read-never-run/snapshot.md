## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] if[14,16] ([16,17] ([17,18] name[18,24] .[24,25] name[25,29] ([29,30] string[30,36|31,35]="test" )[36,37] ,[37,38] false[38,43] )[43,44] )[44,45] {[45,46] if[46,48] ([48,49] name[49,56] ([56,57] )[57,58] )[58,59] var[59,62] name[63,69] =[69,70] ([70,71] name[71,77] .[77,78] name[78,82] ([82,83] string[83,88|84,87]="bad" )[88,89] ,[89,90] num[90,91] )[91,92] }[92,93] name[93,100] .[100,101] name[101,104] ([104,105] typeof[105,111] name[112,118] ,[118,119] name[119,125] .[125,126] name[126,130] ([130,131] string[131,134|132,133]="|" )[134,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: IfStatement[14,93]
    test: SequenceExpression[18,43]
      expressions[0]: CallExpression[18,37]
        callee: MemberExpression[18,29]
          object: Identifier[18,24] name="events"
          property: Identifier[25,29] name="push"
        arguments: Literal[30,36] value="test" raw="\"test\""
      expressions[1]: Literal[38,43] value=false raw="false"
    consequent: BlockStatement[45,93]
      body: IfStatement[46,92]
        test: CallExpression[49,58]
          callee: Identifier[49,56] name="unknown"
        consequent: VariableDeclaration[59,92] kind="var"
          declarations: VariableDeclarator[63,92]
            id: Identifier[63,69] name="ignore"
            init: SequenceExpression[71,91]
              expressions[0]: CallExpression[71,89]
                callee: MemberExpression[71,82]
                  object: Identifier[71,77] name="events"
                  property: Identifier[78,82] name="push"
                arguments: Literal[83,88] value="bad" raw="\"bad\""
              expressions[1]: Literal[90,91] value=1 raw="1"
  body[2]: ExpressionStatement[93,137]
    expression: CallExpression[93,136]
      callee: MemberExpression[93,104]
        object: Identifier[93,100] name="console"
        property: Identifier[101,104] name="log"
      arguments[0]: UnaryExpression[105,118] prefix operator="typeof"
        argument: Identifier[112,118] name="ignore"
      arguments[1]: CallExpression[119,135]
        callee: MemberExpression[119,130]
          object: Identifier[119,125] name="events"
          property: Identifier[126,130] name="join"
        arguments: Literal[131,134] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
if (events.push("test"), false) {
  if (unknown()) var ignore = (events.push("bad"), 1);
}
console.log(typeof ignore, events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];if(events.push("test"),false){if(unknown())var ignore=(events.push("bad"),1)}console.log(typeof ignore,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[];if(events.push(`test`),0)var ignore;console.log(typeof ignore,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[];if((events.push("test"),false)){if(unknown())var ignore=(events.push("bad"),1)}console.log(typeof ignore,events.join("|"));

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var events=[];if(events.push("test"),0)var ignore;console.log(typeof ignore,events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false}: code

```
var events=[];if(events.push("test"),0)var ignore;console.log("undefined",events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var e=[];if(e.push("test"),0)var n;console.log("undefined",e.join("|"));
```
