## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,89] =[90,91] string[92,98|93,97]="test" ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,116] .[116,117] name[117,124] ([124,125] string[125,128|126,127]="e" )[128,129] )[129,130] ;[130,131] var[132,135] name[136,142] =[143,144] string[145,148|146,147]="s" ;[148,149] name[150,157] .[157,158] name[158,161] ([161,162] string[162,168|163,167]="test" .[168,169] name[169,176] ([176,177] name[177,183] )[183,184] )[184,185] ;[185,186] var[187,190] name[191,195] =[196,197] string[198,203|199,202]="abc" ;[203,204] name[205,212] .[212,213] name[213,216] ([216,217] name[217,221] .[221,222] name[222,233] ([233,234] )[234,235] +/-[236,237] name[238,244] ([244,245] name[245,249] .[249,250] name[250,256] ([256,257] )[257,258] </>/<=/>=[259,260] num[261,262] )[262,263] )[263,264] ;[264,265] function[266,274] name[275,280] ([280,281] )[281,282] {[283,284] var[286,289] name[290,291] =[292,293] string[294,301|295,300]="hello" ;[301,302] return[304,310] [[311,312] name[312,313] .[313,314] name[314,320] ([320,321] num[321,322] )[322,323] ][323,324] ;[324,325] }[326,327] name[328,335] .[335,336] name[336,339] ([339,340] name[340,345] ([345,346] )[346,347] )[347,348] ;[348,349] var[350,353] name[354,358] =[359,360] [[361,362] num[362,363] ,[363,364] num[365,366] ][366,367] ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,385] .[385,386] name[386,393] ([393,394] num[394,395] )[395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: VariableDeclaration[81,99] kind="var"
    declarations: VariableDeclarator[85,98]
      id: Identifier[85,89] name="word"
      init: Literal[92,98] value="test" raw="\"test\""
  body[1]: ExpressionStatement[100,131]
    expression: CallExpression[100,130]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: CallExpression[112,129]
        callee: MemberExpression[112,124]
          object: Identifier[112,116] name="word"
          property: Identifier[117,124] name="indexOf"
        arguments: Literal[125,128] value="e" raw="\"e\""
  body[2]: VariableDeclaration[132,149] kind="var"
    declarations: VariableDeclarator[136,148]
      id: Identifier[136,142] name="letter"
      init: Literal[145,148] value="s" raw="\"s\""
  body[3]: ExpressionStatement[150,186]
    expression: CallExpression[150,185]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[162,184]
        callee: MemberExpression[162,176]
          object: Literal[162,168] value="test" raw="\"test\""
          property: Identifier[169,176] name="indexOf"
        arguments: Identifier[177,183] name="letter"
  body[4]: VariableDeclaration[187,204] kind="var"
    declarations: VariableDeclarator[191,203]
      id: Identifier[191,195] name="text"
      init: Literal[198,203] value="abc" raw="\"abc\""
  body[5]: ExpressionStatement[205,265]
    expression: CallExpression[205,264]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments: BinaryExpression[217,263] operator="+"
        left: CallExpression[217,235]
          callee: MemberExpression[217,233]
            object: Identifier[217,221] name="text"
            property: Identifier[222,233] name="toUpperCase"
        right: CallExpression[238,263]
          callee: Identifier[238,244] name="String"
          arguments: BinaryExpression[245,262] operator="<"
            left: CallExpression[245,258]
              callee: MemberExpression[245,256]
                object: Identifier[245,249] name="Math"
                property: Identifier[250,256] name="random"
            right: Literal[261,262] value=2 raw="2"
  body[6]: FunctionDeclaration[266,327]
    id: Identifier[275,280] name="inner"
    body: BlockStatement[283,327]
      body[0]: VariableDeclaration[286,302] kind="var"
        declarations: VariableDeclarator[290,301]
          id: Identifier[290,291] name="s"
          init: Literal[294,301] value="hello" raw="\"hello\""
      body[1]: ReturnStatement[304,325]
        argument: ArrayExpression[311,324]
          elements: CallExpression[312,323]
            callee: MemberExpression[312,320]
              object: Identifier[312,313] name="s"
              property: Identifier[314,320] name="charAt"
            arguments: Literal[321,322] value=1 raw="1"
  body[7]: ExpressionStatement[328,349]
    expression: CallExpression[328,348]
      callee: MemberExpression[328,339]
        object: Identifier[328,335] name="console"
        property: Identifier[336,339] name="log"
      arguments: CallExpression[340,347]
        callee: Identifier[340,345] name="inner"
  body[8]: VariableDeclaration[350,368] kind="var"
    declarations: VariableDeclarator[354,367]
      id: Identifier[354,358] name="list"
      init: ArrayExpression[361,367]
        elements[0]: Literal[362,363] value=1 raw="1"
        elements[1]: Literal[365,366] value=2 raw="2"
  body[9]: ExpressionStatement[369,398]
    expression: CallExpression[369,397]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments: CallExpression[381,396]
        callee: MemberExpression[381,393]
          object: Identifier[381,385] name="list"
          property: Identifier[386,393] name="indexOf"
        arguments: Literal[394,395] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var word = "test";
console.log(word.indexOf("e"));
var letter = "s";
console.log("test".indexOf(letter));
var text = "abc";
console.log(text.toUpperCase() + String(Math.random() < 2));
function inner() {
  var s = "hello";
  return [s.charAt(1)];
}
console.log(inner());
var list = [1, 2];
console.log(list.indexOf(2));
```

## prints {"mode":"minify"}: code

```
var word="test";console.log(word.indexOf("e"));var letter="s";console.log("test".indexOf(letter));var text="abc";console.log(text.toUpperCase()+String(Math.random()<2));function inner(){var s="hello";return[s.charAt(1)]}console.log(inner());var list=[1,2];console.log(list.indexOf(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1),console.log(2),console.log("ABC"+String(Math.random()<2)),console.log(["e"]),console.log([1,2].indexOf(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var word="test";console.log(word.indexOf("e"));var letter="s";console.log("test".indexOf(letter));var text="abc";console.log(text.toUpperCase()+String(Math.random()<2));function inner(){return["e"]}console.log(inner());var list=[1,2];console.log(list.indexOf(2));
```

## prints {"mode":"copy"}: code

```
// A built-in call whose receiver or argument a declarator collapses into folds.
var word = "test";
console.log(word.indexOf("e"));
var letter = "s";
console.log("test".indexOf(letter));
var text = "abc";
console.log(text.toUpperCase() + String(Math.random() < 2));
function inner() {
	var s = "hello";
	return [s.charAt(1)];
}
console.log(inner());
var list = [1, 2];
console.log(list.indexOf(2));

```
