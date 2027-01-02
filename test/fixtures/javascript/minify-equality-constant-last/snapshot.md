## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] return[39,45] [[46,47] null[50,54] ==/!=/===/!==[55,58] name[59,64] ,[64,65] name[68,77] ==/!=/===/!==[78,81] name[82,87] ,[87,88] void[91,95] num[96,97] ==/!=/===/!==[98,100] name[101,106] ,[106,107] true[110,114] ==/!=/===/!==[115,118] name[119,124] ,[124,125] +/-[128,129] num[129,130] ==/!=/===/!==[131,134] name[135,140] ,[140,141] num[144,145] ==/!=/===/!==[146,148] name[149,154] ,[154,155] string[158,161|159,160]="a" ==/!=/===/!==[162,165] name[166,171] ,[171,172] string[175,183|176,182]="object" ==/!=/===/!==[184,186] typeof[187,193] name[194,199] ][201,202] .[202,203] name[203,207] ([207,208] )[208,209] ;[209,210] }[211,212] function[213,221] name[222,226] ([226,227] name[227,232] )[232,233] {[234,235] switch[237,243] ([244,245] num[245,246] )[246,247] {[248,249] case[252,256] name[257,262] :[262,263] return[267,273] string[274,279|275,278]="one" ;[279,280] default[283,290] :[290,291] return[295,301] string[302,309|303,308]="other" ;[309,310] }[312,313] }[314,315] function[316,324] name[325,332] ([332,333] name[333,338] )[338,339] {[340,341] switch[343,349] ([350,351] num[351,352] )[352,353] {[354,355] case[358,362] name[363,366] .[366,367] name[367,371] ([371,372] name[372,377] )[377,378] ||[379,381] num[382,383] :[383,384] name[388,391] .[391,392] name[392,396] ([396,397] string[397,406|398,405]="matched" )[406,407] ;[407,408] }[410,411] }[412,413] name[414,421] ([421,422] string[422,425|423,424]="x" )[425,426] ;[426,427] name[428,435] .[435,436] name[436,439] ([439,440] name[440,445] ([445,446] null[446,450] )[450,451] ,[451,452] name[453,458] ([458,459] +/-[459,460] num[460,461] )[461,462] ,[462,463] name[464,469] ([469,470] num[470,471] )[471,472] ,[472,473] name[474,479] ([479,480] string[480,483|481,482]="a" )[483,484] ,[484,485] name[486,490] ([490,491] num[491,492] )[492,493] ,[493,494] name[495,499] ([499,500] num[500,501] )[501,502] ,[502,503] name[504,507] .[507,508] name[508,512] ([512,513] )[513,514] )[514,515] ;[515,516] end=517
```

## parses: tree

```
Program[0,517] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,212]
    id: Identifier[23,28] name="check"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,212]
      body: ReturnStatement[39,210]
        argument: CallExpression[46,209]
          callee: MemberExpression[46,207]
            object: ArrayExpression[46,202]
              elements[0]: BinaryExpression[50,64] operator="==="
                left: Literal[50,54] raw="null"
                right: Identifier[59,64] name="value"
              elements[1]: BinaryExpression[68,87] operator="==="
                left: Identifier[68,77] name="undefined"
                right: Identifier[82,87] name="value"
              elements[2]: BinaryExpression[91,106] operator="=="
                left: UnaryExpression[91,97] prefix operator="void"
                  argument: Literal[96,97] value=0 raw="0"
                right: Identifier[101,106] name="value"
              elements[3]: BinaryExpression[110,124] operator="==="
                left: Literal[110,114] value=true raw="true"
                right: Identifier[119,124] name="value"
              elements[4]: BinaryExpression[128,140] operator="==="
                left: UnaryExpression[128,130] prefix operator="-"
                  argument: Literal[129,130] value=1 raw="1"
                right: Identifier[135,140] name="value"
              elements[5]: BinaryExpression[144,154] operator="=="
                left: Literal[144,145] value=2 raw="2"
                right: Identifier[149,154] name="value"
              elements[6]: BinaryExpression[158,171] operator="!=="
                left: Literal[158,161] value="a" raw="\"a\""
                right: Identifier[166,171] name="value"
              elements[7]: BinaryExpression[175,199] operator="=="
                left: Literal[175,183] value="object" raw="\"object\""
                right: UnaryExpression[187,199] prefix operator="typeof"
                  argument: Identifier[194,199] name="value"
            property: Identifier[203,207] name="join"
  body[2]: FunctionDeclaration[213,315]
    id: Identifier[222,226] name="pick"
    params: Identifier[227,232] name="value"
    body: BlockStatement[234,315]
      body: SwitchStatement[237,313]
        discriminant: Literal[245,246] value=1 raw="1"
        cases[0]: SwitchCase[252,280]
          test: Identifier[257,262] name="value"
          consequent: ReturnStatement[267,280]
            argument: Literal[274,279] value="one" raw="\"one\""
        cases[1]: SwitchCase[283,310]
          consequent: ReturnStatement[295,310]
            argument: Literal[302,309] value="other" raw="\"other\""
  body[3]: FunctionDeclaration[316,413]
    id: Identifier[325,332] name="grouped"
    params: Identifier[333,338] name="value"
    body: BlockStatement[340,413]
      body: SwitchStatement[343,411]
        discriminant: Literal[351,352] value=2 raw="2"
        cases: SwitchCase[358,408]
          test: LogicalExpression[363,383] operator="||"
            left: CallExpression[363,378]
              callee: MemberExpression[363,371]
                object: Identifier[363,366] name="log"
                property: Identifier[367,371] name="push"
              arguments: Identifier[372,377] name="value"
            right: Literal[382,383] value=2 raw="2"
          consequent: ExpressionStatement[388,408]
            expression: CallExpression[388,407]
              callee: MemberExpression[388,396]
                object: Identifier[388,391] name="log"
                property: Identifier[392,396] name="push"
              arguments: Literal[397,406] value="matched" raw="\"matched\""
  body[4]: ExpressionStatement[414,427]
    expression: CallExpression[414,426]
      callee: Identifier[414,421] name="grouped"
      arguments: Literal[422,425] value="x" raw="\"x\""
  body[5]: ExpressionStatement[428,516]
    expression: CallExpression[428,515]
      callee: MemberExpression[428,439]
        object: Identifier[428,435] name="console"
        property: Identifier[436,439] name="log"
      arguments[0]: CallExpression[440,451]
        callee: Identifier[440,445] name="check"
        arguments: Literal[446,450] raw="null"
      arguments[1]: CallExpression[453,462]
        callee: Identifier[453,458] name="check"
        arguments: UnaryExpression[459,461] prefix operator="-"
          argument: Literal[460,461] value=1 raw="1"
      arguments[2]: CallExpression[464,472]
        callee: Identifier[464,469] name="check"
        arguments: Literal[470,471] value=2 raw="2"
      arguments[3]: CallExpression[474,484]
        callee: Identifier[474,479] name="check"
        arguments: Literal[480,483] value="a" raw="\"a\""
      arguments[4]: CallExpression[486,493]
        callee: Identifier[486,490] name="pick"
        arguments: Literal[491,492] value=1 raw="1"
      arguments[5]: CallExpression[495,502]
        callee: Identifier[495,499] name="pick"
        arguments: Literal[500,501] value=2 raw="2"
      arguments[6]: CallExpression[504,514]
        callee: MemberExpression[504,512]
          object: Identifier[504,507] name="log"
          property: Identifier[508,512] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(value) {
  return [
    null === value,
    undefined === value,
    void 0 == value,
    true === value,
    -1 === value,
    2 == value,
    "a" !== value,
    "object" == typeof value
  ].join();
}
function pick(value) {
  switch (1) {
    case value:
      return "one";
    default:
      return "other";
  }
}
function grouped(value) {
  switch (2) {
    case log.push(value) || 2:
      log.push("matched");
  }
}
grouped("x");
console.log(
  check(null),
  check(-1),
  check(2),
  check("a"),
  pick(1),
  pick(2),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function check(value){return[null===value,undefined===value,void 0==value,true===value,-1===value,2==value,"a"!==value,"object"==typeof value].join()}function pick(value){switch(1){case value:return"one";default:return"other"}}function grouped(value){switch(2){case log.push(value)||2:log.push("matched")}}grouped("x");console.log(check(null),check(-1),check(2),check("a"),pick(1),pick(2),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(value){return[null===value,void 0===value,null==value,!0===value,-1===value,2==value,"a"!==value,typeof value=="object"].join()}function pick(value){return 1===value?"one":"other"}function grouped(value){(log.push(value)||2)===2&&log.push("matched")}grouped("x"),console.log(check(null),check(-1),check(2),check("a"),pick(1),pick(2),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function check(value){return[null===value,void 0===value,null==value,!0===value,-1===value,2==value,`a`!==value,typeof value==`object`].join()}function pick(value){return 1===value?`one`:`other`}function grouped(value){(log.push(value)||2)===2&&log.push(`matched`)}grouped(`x`),console.log(check(null),check(-1),check(2),check(`a`),pick(1),pick(2),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check(value) {
	return [
		null === value,
		undefined === value,
		void 0 == value,
		true === value,
		-1 === value,
		2 == value,
		"a" !== value,
		"object" == typeof value
	].join();
}
function pick(value) {
	switch (1) {
		case value:
			return "one";
		default:
			return "other";
	}
}
function grouped(value) {
	switch (2) {
		case log.push(value) || 2:
			log.push("matched");
	}
}
grouped("x");
console.log(check(null), check(-1), check(2), check("a"), pick(1), pick(2), log.join());

```
