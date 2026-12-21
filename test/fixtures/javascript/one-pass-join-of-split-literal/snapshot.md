## tokenizes: tokens

```
comment[0,75|2,75|0,2]// var[76,79] name[80,88] =[89,90] string[91,98|92,97]="c_c_c" .[98,99] name[99,104] ([104,105] string[105,108|106,107]="c" )[108,109] .[109,110] name[110,114] ([114,115] string[115,118|116,117]="x" )[118,119] ;[119,120] var[121,124] name[125,131] =[132,133] string[134,141|135,140]="a b c" .[141,142] name[142,147] ([147,148] string[148,151|149,150]=" " )[151,152] .[152,153] name[153,157] ([157,158] )[158,159] ;[159,160] var[161,164] name[165,171] =[172,173] string[174,179|175,178]="abc" .[179,180] name[180,185] ([185,186] string[186,188|187,187]="" )[188,189] .[189,190] name[190,194] ([194,195] string[195,198|196,197]="-" )[198,199] ;[199,200] comment[201,263|203,263|201,203]// function[264,272] name[273,277] ([277,278] name[278,283] )[283,284] {[285,286] return[288,294] [[295,296] string[296,301|297,300]="abc" .[301,302] name[302,307] ([307,308] regexp[308,311|309,310]=/b/ )[311,312] .[312,313] name[313,317] ([317,318] string[318,321|319,320]="-" )[321,322] ,[322,323] string[324,329|325,328]="abc" .[329,330] name[330,335] ([335,336] string[336,339|337,338]="b" ,[339,340] name[341,346] .[346,347] name[347,353] )[353,354] .[354,355] name[355,359] ([359,360] string[360,363|361,362]="-" )[363,364] ,[364,365] name[366,371] .[371,372] name[372,377] ([377,378] string[378,381|379,380]="_" )[381,382] .[382,383] name[383,387] ([387,388] string[388,390|389,389]="" )[390,391] ][391,392] ;[392,393] }[394,395] name[396,403] .[403,404] name[404,407] ([407,408] name[408,416] ,[416,417] name[418,424] ,[424,425] name[426,432] ,[432,433] name[434,438] ([438,439] string[439,444|440,443]="x_y" )[444,445] )[445,446] ;[446,447] end=448
```

## parses: tree

```
Program[0,448] sourceType="module"
  body[0]: VariableDeclaration[76,120] kind="var"
    declarations: VariableDeclarator[80,119]
      id: Identifier[80,88] name="replaced"
      init: CallExpression[91,119]
        callee: MemberExpression[91,114]
          object: CallExpression[91,109]
            callee: MemberExpression[91,104]
              object: Literal[91,98] value="c_c_c" raw="\"c_c_c\""
              property: Identifier[99,104] name="split"
            arguments: Literal[105,108] value="c" raw="\"c\""
          property: Identifier[110,114] name="join"
        arguments: Literal[115,118] value="x" raw="\"x\""
  body[1]: VariableDeclaration[121,160] kind="var"
    declarations: VariableDeclarator[125,159]
      id: Identifier[125,131] name="listed"
      init: CallExpression[134,159]
        callee: MemberExpression[134,157]
          object: CallExpression[134,152]
            callee: MemberExpression[134,147]
              object: Literal[134,141] value="a b c" raw="\"a b c\""
              property: Identifier[142,147] name="split"
            arguments: Literal[148,151] value=" " raw="\" \""
          property: Identifier[153,157] name="join"
  body[2]: VariableDeclaration[161,200] kind="var"
    declarations: VariableDeclarator[165,199]
      id: Identifier[165,171] name="spaced"
      init: CallExpression[174,199]
        callee: MemberExpression[174,194]
          object: CallExpression[174,189]
            callee: MemberExpression[174,185]
              object: Literal[174,179] value="abc" raw="\"abc\""
              property: Identifier[180,185] name="split"
            arguments: Literal[186,188] raw="\"\""
          property: Identifier[190,194] name="join"
        arguments: Literal[195,198] value="-" raw="\"-\""
  body[3]: FunctionDeclaration[264,395]
    id: Identifier[273,277] name="kept"
    params: Identifier[278,283] name="value"
    body: BlockStatement[285,395]
      body: ReturnStatement[288,393]
        argument: ArrayExpression[295,392]
          elements[0]: CallExpression[296,322]
            callee: MemberExpression[296,317]
              object: CallExpression[296,312]
                callee: MemberExpression[296,307]
                  object: Literal[296,301] value="abc" raw="\"abc\""
                  property: Identifier[302,307] name="split"
                arguments: Literal[308,311] raw="/b/"
              property: Identifier[313,317] name="join"
            arguments: Literal[318,321] value="-" raw="\"-\""
          elements[1]: CallExpression[324,364]
            callee: MemberExpression[324,359]
              object: CallExpression[324,354]
                callee: MemberExpression[324,335]
                  object: Literal[324,329] value="abc" raw="\"abc\""
                  property: Identifier[330,335] name="split"
                arguments[0]: Literal[336,339] value="b" raw="\"b\""
                arguments[1]: MemberExpression[341,353]
                  object: Identifier[341,346] name="value"
                  property: Identifier[347,353] name="length"
              property: Identifier[355,359] name="join"
            arguments: Literal[360,363] value="-" raw="\"-\""
          elements[2]: CallExpression[366,391]
            callee: MemberExpression[366,387]
              object: CallExpression[366,382]
                callee: MemberExpression[366,377]
                  object: Identifier[366,371] name="value"
                  property: Identifier[372,377] name="split"
                arguments: Literal[378,381] value="_" raw="\"_\""
              property: Identifier[383,387] name="join"
            arguments: Literal[388,390] raw="\"\""
  body[4]: ExpressionStatement[396,447]
    expression: CallExpression[396,446]
      callee: MemberExpression[396,407]
        object: Identifier[396,403] name="console"
        property: Identifier[404,407] name="log"
      arguments[0]: Identifier[408,416] name="replaced"
      arguments[1]: Identifier[418,424] name="listed"
      arguments[2]: Identifier[426,432] name="spaced"
      arguments[3]: CallExpression[434,445]
        callee: Identifier[434,438] name="kept"
        arguments: Literal[439,444] value="x_y" raw="\"x_y\""
```

## prints {"mode":"beautify"}: code

```
var replaced = "c_c_c".split("c").join("x");
var listed = "a b c".split(" ").join();
var spaced = "abc".split("").join("-");
function kept(value) {
  return [
    "abc".split(/b/).join("-"),
    "abc".split("b", value.length).join("-"),
    value.split("_").join("")
  ];
}
console.log(replaced, listed, spaced, kept("x_y"));
```

## prints {"mode":"minify"}: code

```
var replaced="c_c_c".split("c").join("x");var listed="a b c".split(" ").join();var spaced="abc".split("").join("-");function kept(value){return["abc".split(/b/).join("-"),"abc".split("b",value.length).join("-"),value.split("_").join("")]}console.log(replaced,listed,spaced,kept("x_y"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var replaced="x_x_x",listed="a,b,c",spaced="a-b-c";function kept(value){return["abc".split(/b/).join("-"),"abc".split("b",value.length).join("-"),value.split("_").join("")]}console.log(replaced,listed,spaced,kept("x_y"));
```

## prints {"mode":"minify","compress":{}}: code

```
var replaced="x_x_x",listed="a,b,c",spaced="a-b-c";function kept(e){return["abc".split(/b/).join("-"),"abc".split("b",e.length).join("-"),e.split("_").join("")]}console.log(replaced,listed,spaced,kept("x_y"));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
var replaced="x_x_x",listed="a,b,c",spaced="a-b-c";function kept(value){return["abc".split(/b/).join("-"),"abc".split("b",value.length).join("-"),value.split("_").join("")]}console.log(replaced,listed,spaced,kept("x_y"));
```

## prints {"mode":"copy"}: code

```
// A string literal split by a constant string joins as the array it makes.
var replaced = "c_c_c".split("c").join("x");
var listed = "a b c".split(" ").join();
var spaced = "abc".split("").join("-");
// A pattern, a limit not known or a receiver not known stays.
function kept(value) {
	return ["abc".split(/b/).join("-"), "abc".split("b", value.length).join("-"), value.split("_").join("")];
}
console.log(replaced, listed, spaced, kept("x_y"));

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log("x_x_x","a,b,c","a-b-c",["abc".split(/b/).join("-"),"a-c","xy"]);
```
