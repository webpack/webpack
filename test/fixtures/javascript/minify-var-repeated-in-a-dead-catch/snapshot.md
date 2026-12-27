## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] )[30,31] {[32,33] try[35,38] {[39,40] }[42,43] catch[44,49] ([50,51] name[51,56] )[56,57] {[58,59] var[62,65] name[66,71] =[72,73] name[74,78] ([78,79] )[79,80] ;[80,81] try[84,87] {[88,89] var[93,96] name[97,102] =[103,104] name[105,109] ([109,110] )[110,111] ;[111,112] }[115,116] catch[117,122] ([123,124] name[124,129] )[129,130] {[131,132] }[132,133] }[135,136] return[138,144] name[145,150] ;[150,151] }[152,153] function[154,162] name[163,169] ([169,170] )[170,171] {[172,173] try[175,178] {[179,180] }[182,183] catch[184,189] ([190,191] name[191,196] )[196,197] {[198,199] var[202,205] name[206,210] =[211,212] num[213,214] ;[214,215] try[218,221] {[222,223] var[227,230] name[231,235] =[236,237] num[238,239] ;[239,240] }[243,244] catch[245,250] ([251,252] name[252,257] )[257,258] {[259,260] var[264,267] name[268,272] =[273,274] num[275,276] ;[276,277] }[280,281] }[283,284] return[286,292] typeof[293,299] name[300,304] ;[304,305] }[306,307] function[308,316] name[317,321] ([321,322] )[322,323] {[324,325] return[327,333] num[334,335] ;[335,336] }[337,338] name[339,342] .[342,343] name[343,347] ([347,348] name[348,354] ([354,355] )[355,356] ,[356,357] name[358,364] ([364,365] )[365,366] )[366,367] ;[367,368] name[369,376] .[376,377] name[377,380] ([380,381] name[381,384] .[384,385] name[385,389] ([389,390] string[390,393|391,392]="," )[393,394] )[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,153]
    id: Identifier[23,29] name="nested"
    body: BlockStatement[32,153]
      body[0]: TryStatement[35,136]
        block: BlockStatement[39,43]
        handler: CatchClause[44,136]
          param: Identifier[51,56] name="error"
          body: BlockStatement[58,136]
            body[0]: VariableDeclaration[62,81] kind="var"
              declarations: VariableDeclarator[66,80]
                id: Identifier[66,71] name="value"
                init: CallExpression[74,80]
                  callee: Identifier[74,78] name="read"
            body[1]: TryStatement[84,133]
              block: BlockStatement[88,116]
                body: VariableDeclaration[93,112] kind="var"
                  declarations: VariableDeclarator[97,111]
                    id: Identifier[97,102] name="value"
                    init: CallExpression[105,111]
                      callee: Identifier[105,109] name="read"
              handler: CatchClause[117,133]
                param: Identifier[124,129] name="inner"
                body: BlockStatement[131,133]
      body[1]: ReturnStatement[138,151]
        argument: Identifier[145,150] name="value"
  body[2]: FunctionDeclaration[154,307]
    id: Identifier[163,169] name="deeper"
    body: BlockStatement[172,307]
      body[0]: TryStatement[175,284]
        block: BlockStatement[179,183]
        handler: CatchClause[184,284]
          param: Identifier[191,196] name="error"
          body: BlockStatement[198,284]
            body[0]: VariableDeclaration[202,215] kind="var"
              declarations: VariableDeclarator[206,214]
                id: Identifier[206,210] name="kind"
                init: Literal[213,214] value=1 raw="1"
            body[1]: TryStatement[218,281]
              block: BlockStatement[222,244]
                body: VariableDeclaration[227,240] kind="var"
                  declarations: VariableDeclarator[231,239]
                    id: Identifier[231,235] name="kind"
                    init: Literal[238,239] value=2 raw="2"
              handler: CatchClause[245,281]
                param: Identifier[252,257] name="inner"
                body: BlockStatement[259,281]
                  body: VariableDeclaration[264,277] kind="var"
                    declarations: VariableDeclarator[268,276]
                      id: Identifier[268,272] name="kind"
                      init: Literal[275,276] value=3 raw="3"
      body[1]: ReturnStatement[286,305]
        argument: UnaryExpression[293,304] prefix operator="typeof"
          argument: Identifier[300,304] name="kind"
  body[3]: FunctionDeclaration[308,338]
    id: Identifier[317,321] name="read"
    body: BlockStatement[324,338]
      body: ReturnStatement[327,336]
        argument: Literal[334,335] value=1 raw="1"
  body[4]: ExpressionStatement[339,368]
    expression: CallExpression[339,367]
      callee: MemberExpression[339,347]
        object: Identifier[339,342] name="log"
        property: Identifier[343,347] name="push"
      arguments[0]: CallExpression[348,356]
        callee: Identifier[348,354] name="nested"
      arguments[1]: CallExpression[358,366]
        callee: Identifier[358,364] name="deeper"
  body[5]: ExpressionStatement[369,396]
    expression: CallExpression[369,395]
      callee: MemberExpression[369,380]
        object: Identifier[369,376] name="console"
        property: Identifier[377,380] name="log"
      arguments: CallExpression[381,394]
        callee: MemberExpression[381,389]
          object: Identifier[381,384] name="log"
          property: Identifier[385,389] name="join"
        arguments: Literal[390,393] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function nested() {
  try {} catch (error) {
    var value = read();
    try {
      var value = read();
    } catch (inner) {}
  }
  return value;
}
function deeper() {
  try {} catch (error) {
    var kind = 1;
    try {
      var kind = 2;
    } catch (inner) {
      var kind = 3;
    }
  }
  return typeof kind;
}
function read() {
  return 1;
}
log.push(nested(), deeper());
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function nested(){try{}catch(error){var value=read();try{var value=read()}catch(inner){}}return value}function deeper(){try{}catch(error){var kind=1;try{var kind=2}catch(inner){var kind=3}}return typeof kind}function read(){return 1}log.push(nested(),deeper());console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function nested(){var value;return value}function deeper(){var kind;return typeof kind}function read(){return 1}log.push(nested(),deeper()),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function nested(){var r;return r}function deeper(){var r;return typeof r}function read(){return 1}log.push(nested(),deeper()),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function nested() {
	try {
	} catch (error) {
		var value = read();
		try {
			var value = read();
		} catch (inner) {}
	}
	return value;
}
function deeper() {
	try {
	} catch (error) {
		var kind = 1;
		try {
			var kind = 2;
		} catch (inner) {
			var kind = 3;
		}
	}
	return typeof kind;
}
function read() {
	return 1;
}
log.push(nested(), deeper());
console.log(log.join(","));

```
