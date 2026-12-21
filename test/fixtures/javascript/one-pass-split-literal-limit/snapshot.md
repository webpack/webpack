## tokenizes: tokens

```
comment[0,67|2,67|0,2]// var[68,71] name[72,77] =[78,79] string[80,85|81,84]="abc" .[85,86] name[86,91] ([91,92] string[92,95|93,94]="b" ,[95,96] num[97,98] )[98,99] .[99,100] name[100,104] ([104,105] string[105,108|106,107]="-" )[108,109] ;[109,110] var[111,114] name[115,120] =[121,122] string[123,130|124,129]="a,b,c" .[130,131] name[131,136] ([136,137] string[137,140|138,139]="," ,[140,141] num[142,143] )[143,144] .[144,145] name[145,151] ;[151,152] var[153,156] name[157,161] =[162,163] string[164,171|165,170]="a,b,c" .[171,172] name[172,177] ([177,178] string[178,181|179,180]="," ,[181,182] num[183,184] )[184,185] .[185,186] name[186,190] ([190,191] )[191,192] ;[192,193] comment[194,243|196,243|194,196]// function[244,252] name[253,257] ([257,258] name[258,263] )[263,264] {[265,266] return[268,274] [[275,276] string[276,283|277,282]="a,b,c" .[283,284] name[284,289] ([289,290] string[290,293|291,292]="," ,[293,294] +/-[295,296] num[296,297] )[297,298] .[298,299] name[299,303] ([303,304] )[304,305] ,[305,306] string[307,314|308,313]="a,b,c" .[314,315] name[315,320] ([320,321] string[321,324|322,323]="," ,[324,325] num[326,329] )[329,330] .[330,331] name[331,335] ([335,336] )[336,337] ,[337,338] string[339,346|340,345]="a,b,c" .[346,347] name[347,352] ([352,353] string[353,356|354,355]="," ,[356,357] name[358,363] )[363,364] .[364,365] name[365,369] ([369,370] )[370,371] ][371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,393] ,[393,394] name[395,400] ,[400,401] name[402,406] ,[406,407] name[408,412] ([412,413] num[413,414] )[414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: VariableDeclaration[68,110] kind="var"
    declarations: VariableDeclarator[72,109]
      id: Identifier[72,77] name="first"
      init: CallExpression[80,109]
        callee: MemberExpression[80,104]
          object: CallExpression[80,99]
            callee: MemberExpression[80,91]
              object: Literal[80,85] value="abc" raw="\"abc\""
              property: Identifier[86,91] name="split"
            arguments[0]: Literal[92,95] value="b" raw="\"b\""
            arguments[1]: Literal[97,98] value=1 raw="1"
          property: Identifier[100,104] name="join"
        arguments: Literal[105,108] value="-" raw="\"-\""
  body[1]: VariableDeclaration[111,152] kind="var"
    declarations: VariableDeclarator[115,151]
      id: Identifier[115,120] name="count"
      init: MemberExpression[123,151]
        object: CallExpression[123,144]
          callee: MemberExpression[123,136]
            object: Literal[123,130] value="a,b,c" raw="\"a,b,c\""
            property: Identifier[131,136] name="split"
          arguments[0]: Literal[137,140] value="," raw="\",\""
          arguments[1]: Literal[142,143] value=2 raw="2"
        property: Identifier[145,151] name="length"
  body[2]: VariableDeclaration[153,193] kind="var"
    declarations: VariableDeclarator[157,192]
      id: Identifier[157,161] name="none"
      init: CallExpression[164,192]
        callee: MemberExpression[164,190]
          object: CallExpression[164,185]
            callee: MemberExpression[164,177]
              object: Literal[164,171] value="a,b,c" raw="\"a,b,c\""
              property: Identifier[172,177] name="split"
            arguments[0]: Literal[178,181] value="," raw="\",\""
            arguments[1]: Literal[183,184] value=0 raw="0"
          property: Identifier[186,190] name="join"
  body[3]: FunctionDeclaration[244,375]
    id: Identifier[253,257] name="kept"
    params: Identifier[258,263] name="limit"
    body: BlockStatement[265,375]
      body: ReturnStatement[268,373]
        argument: ArrayExpression[275,372]
          elements[0]: CallExpression[276,305]
            callee: MemberExpression[276,303]
              object: CallExpression[276,298]
                callee: MemberExpression[276,289]
                  object: Literal[276,283] value="a,b,c" raw="\"a,b,c\""
                  property: Identifier[284,289] name="split"
                arguments[0]: Literal[290,293] value="," raw="\",\""
                arguments[1]: UnaryExpression[295,297] prefix operator="-"
                  argument: Literal[296,297] value=1 raw="1"
              property: Identifier[299,303] name="join"
          elements[1]: CallExpression[307,337]
            callee: MemberExpression[307,335]
              object: CallExpression[307,330]
                callee: MemberExpression[307,320]
                  object: Literal[307,314] value="a,b,c" raw="\"a,b,c\""
                  property: Identifier[315,320] name="split"
                arguments[0]: Literal[321,324] value="," raw="\",\""
                arguments[1]: Literal[326,329] value=1.5 raw="1.5"
              property: Identifier[331,335] name="join"
          elements[2]: CallExpression[339,371]
            callee: MemberExpression[339,369]
              object: CallExpression[339,364]
                callee: MemberExpression[339,352]
                  object: Literal[339,346] value="a,b,c" raw="\"a,b,c\""
                  property: Identifier[347,352] name="split"
                arguments[0]: Literal[353,356] value="," raw="\",\""
                arguments[1]: Identifier[358,363] name="limit"
              property: Identifier[365,369] name="join"
  body[4]: ExpressionStatement[376,417]
    expression: CallExpression[376,416]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments[0]: Identifier[388,393] name="first"
      arguments[1]: Identifier[395,400] name="count"
      arguments[2]: Identifier[402,406] name="none"
      arguments[3]: CallExpression[408,415]
        callee: Identifier[408,412] name="kept"
        arguments: Literal[413,414] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var first = "abc".split("b", 1).join("-");
var count = "a,b,c".split(",", 2).length;
var none = "a,b,c".split(",", 0).join();
function kept(limit) {
  return [
    "a,b,c".split(",", -1).join(),
    "a,b,c".split(",", 1.5).join(),
    "a,b,c".split(",", limit).join()
  ];
}
console.log(first, count, none, kept(1));
```

## prints {"mode":"minify"}: code

```
var first="abc".split("b",1).join("-");var count="a,b,c".split(",",2).length;var none="a,b,c".split(",",0).join();function kept(limit){return["a,b,c".split(",",-1).join(),"a,b,c".split(",",1.5).join(),"a,b,c".split(",",limit).join()]}console.log(first,count,none,kept(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var first="a",count=2,none="";function kept(limit){return["a,b,c".split(",",-1).join(),"a,b,c".split(",",1.5).join(),"a,b,c".split(",",limit).join()]}console.log(first,count,none,kept(1));
```

## prints {"mode":"minify","compress":{}}: code

```
var first="a",count=2,none="";function kept(i){return["a,b,c".split(",",-1).join(),"a,b,c".split(",",1.5).join(),"a,b,c".split(",",i).join()]}console.log(first,count,none,kept(1));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var first="a",count=2,none="";function kept(limit){return["a,b,c".split(",",-1).join(),"a,b,c".split(",",1.5).join(),"a,b,c".split(",",limit).join()]}console.log(first,count,none,kept(1));
```

## prints {"mode":"copy"}: code

```
// A constant integer limit counts the parts a split literal makes.
var first = "abc".split("b", 1).join("-");
var count = "a,b,c".split(",", 2).length;
var none = "a,b,c".split(",", 0).join();
// A negative, fractional or unknown limit stays.
function kept(limit) {
	return ["a,b,c".split(",", -1).join(), "a,b,c".split(",", 1.5).join(), "a,b,c".split(",", limit).join()];
}
console.log(first, count, none, kept(1));

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log("a",2,"",["a,b,c".split(",",-1).join(),"a,b,c".split(",",1.5).join(),"a"]);
```
