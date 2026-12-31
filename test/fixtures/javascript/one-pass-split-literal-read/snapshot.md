## tokenizes: tokens

```
comment[0,75|2,75|0,2]// var[76,79] name[80,85] =[86,87] string[88,95|89,94]="a,b,c" .[95,96] name[96,101] ([101,102] string[102,105|103,104]="," )[105,106] .[106,107] name[107,113] ;[113,114] var[115,118] name[119,125] =[126,127] string[128,135|129,134]="a,b,c" .[135,136] name[136,141] ([141,142] string[142,145|143,144]="," )[145,146] [[146,147] num[147,148] ][148,149] ;[149,150] comment[151,203|153,203|151,153]// function[204,212] name[213,217] ([217,218] name[218,223] )[223,224] {[225,226] var[228,231] name[232,237] =[238,239] string[240,245|241,244]="a,b" .[245,246] name[246,251] ([251,252] string[252,255|253,254]="," )[255,256] ;[256,257] name[259,264] [[264,265] num[265,266] ][266,267] =[268,269] string[270,273|271,272]="x" ;[273,274] return[276,282] [[283,284] string[284,291|285,290]="a,b,c" .[291,292] name[292,297] ([297,298] string[298,301|299,300]="," )[301,302] [[302,303] num[303,304] ][304,305] ,[305,306] string[307,314|308,313]="a,b,c" .[314,315] name[315,320] ([320,321] string[321,324|322,323]="," )[324,325] [[325,326] name[326,331] ][331,332] ,[332,333] name[334,339] ][339,340] ;[340,341] }[342,343] name[344,351] .[351,352] name[352,355] ([355,356] name[356,361] ,[361,362] name[363,369] ,[369,370] name[371,375] ([375,376] num[376,377] )[377,378] )[378,379] ;[379,380] end=381
```

## parses: tree

```
Program[0,381] sourceType="module"
  body[0]: VariableDeclaration[76,114] kind="var"
    declarations: VariableDeclarator[80,113]
      id: Identifier[80,85] name="count"
      init: MemberExpression[88,113]
        object: CallExpression[88,106]
          callee: MemberExpression[88,101]
            object: Literal[88,95] value="a,b,c" raw="\"a,b,c\""
            property: Identifier[96,101] name="split"
          arguments: Literal[102,105] value="," raw="\",\""
        property: Identifier[107,113] name="length"
  body[1]: VariableDeclaration[115,150] kind="var"
    declarations: VariableDeclarator[119,149]
      id: Identifier[119,125] name="second"
      init: MemberExpression[128,149] computed
        object: CallExpression[128,146]
          callee: MemberExpression[128,141]
            object: Literal[128,135] value="a,b,c" raw="\"a,b,c\""
            property: Identifier[136,141] name="split"
          arguments: Literal[142,145] value="," raw="\",\""
        property: Literal[147,148] value=1 raw="1"
  body[2]: FunctionDeclaration[204,343]
    id: Identifier[213,217] name="kept"
    params: Identifier[218,223] name="index"
    body: BlockStatement[225,343]
      body[0]: VariableDeclaration[228,257] kind="var"
        declarations: VariableDeclarator[232,256]
          id: Identifier[232,237] name="parts"
          init: CallExpression[240,256]
            callee: MemberExpression[240,251]
              object: Literal[240,245] value="a,b" raw="\"a,b\""
              property: Identifier[246,251] name="split"
            arguments: Literal[252,255] value="," raw="\",\""
      body[1]: ExpressionStatement[259,274]
        expression: AssignmentExpression[259,273] operator="="
          left: MemberExpression[259,267] computed
            object: Identifier[259,264] name="parts"
            property: Literal[265,266] value=1 raw="1"
          right: Literal[270,273] value="x" raw="\"x\""
      body[2]: ReturnStatement[276,341]
        argument: ArrayExpression[283,340]
          elements[0]: MemberExpression[284,305] computed
            object: CallExpression[284,302]
              callee: MemberExpression[284,297]
                object: Literal[284,291] value="a,b,c" raw="\"a,b,c\""
                property: Identifier[292,297] name="split"
              arguments: Literal[298,301] value="," raw="\",\""
            property: Literal[303,304] value=5 raw="5"
          elements[1]: MemberExpression[307,332] computed
            object: CallExpression[307,325]
              callee: MemberExpression[307,320]
                object: Literal[307,314] value="a,b,c" raw="\"a,b,c\""
                property: Identifier[315,320] name="split"
              arguments: Literal[321,324] value="," raw="\",\""
            property: Identifier[326,331] name="index"
          elements[2]: Identifier[334,339] name="parts"
  body[3]: ExpressionStatement[344,380]
    expression: CallExpression[344,379]
      callee: MemberExpression[344,355]
        object: Identifier[344,351] name="console"
        property: Identifier[352,355] name="log"
      arguments[0]: Identifier[356,361] name="count"
      arguments[1]: Identifier[363,369] name="second"
      arguments[2]: CallExpression[371,378]
        callee: Identifier[371,375] name="kept"
        arguments: Literal[376,377] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var count = "a,b,c".split(",").length;
var second = "a,b,c".split(",")[1];
function kept(index) {
  var parts = "a,b".split(",");
  parts[1] = "x";
  return ["a,b,c".split(",")[5], "a,b,c".split(",")[index], parts];
}
console.log(count, second, kept(0));
```

## prints {"mode":"minify"}: code

```
var count="a,b,c".split(",").length;var second="a,b,c".split(",")[1];function kept(index){var parts="a,b".split(",");parts[1]="x";return["a,b,c".split(",")[5],"a,b,c".split(",")[index],parts]}console.log(count,second,kept(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=3,second="b";function kept(index){var parts="a,b".split(",");return parts[1]="x",["a,b,c".split(",")[5],"a,b,c".split(",")[index],parts]}console.log(count,second,kept(0));
```

## prints {"mode":"minify","compress":{}}: code

```
var count=3,second="b";function kept(t){var a="a,b".split(",");return a[1]="x",["a,b,c".split(",")[5],"a,b,c".split(",")[t],a]}console.log(count,second,kept(0));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var count=3,second="b";function kept(index){var parts="a,b".split(",");return parts[1]="x",["a,b,c".split(",")[5],"a,b,c".split(",")[index],parts]}console.log(count,second,kept(0));
```

## prints {"mode":"copy"}: code

```
// A string literal split by a constant string reads as the array it makes.
var count = "a,b,c".split(",").length;
var second = "a,b,c".split(",")[1];
// An index past it, one not known or a write stays.
function kept(index) {
	var parts = "a,b".split(",");
	parts[1] = "x";
	return ["a,b,c".split(",")[5], "a,b,c".split(",")[index], parts];
}
console.log(count, second, kept(0));

```
