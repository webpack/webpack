## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] const[23,28] name[29,30] =[31,32] function[33,41] name[42,47] ([47,48] )[48,49] {[50,51] return[54,60] name[61,66] ;[66,67] }[69,70] ;[70,71] function[73,81] name[82,87] ([87,88] )[88,89] {[90,91] return[94,100] name[101,102] ([102,103] )[103,104] ;[104,105] }[107,108] return[110,116] name[117,122] ([122,123] )[123,124] ==/!=/===/!==[125,128] name[129,134] ([134,135] )[135,136] ;[136,137] }[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,160] ([160,161] )[161,162] )[162,163] ;[163,164] function[165,173] name[174,182] ([182,183] )[183,184] {[185,186] name[188,191] name[192,193] =[194,195] function[196,204] name[205,210] ([210,211] )[211,212] {[213,214] return[217,223] name[224,229] ;[229,230] }[232,233] ;[233,234] function[236,244] name[245,250] ([250,251] )[251,252] {[253,254] return[257,263] name[264,265] ([265,266] )[266,267] ;[267,268] }[270,271] return[273,279] name[280,285] ([285,286] )[286,287] ==/!=/===/!==[288,291] name[292,297] ([297,298] )[298,299] ;[299,300] }[301,302] name[303,310] .[310,311] name[311,314] ([314,315] name[315,323] ([323,324] )[324,325] )[325,326] ;[326,327] function[328,336] name[337,342] ([342,343] )[343,344] {[345,346] var[348,351] name[352,353] =[354,355] function[356,364] name[365,370] ([370,371] )[371,372] {[373,374] return[377,383] name[384,389] ;[389,390] }[392,393] ;[393,394] function[396,404] name[405,410] ([410,411] )[411,412] {[413,414] return[417,423] name[424,425] ([425,426] )[426,427] ;[427,428] }[430,431] return[433,439] name[440,445] ([445,446] )[446,447] ==/!=/===/!==[448,451] name[452,457] ([457,458] )[458,459] ;[459,460] }[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,480] ([480,481] )[481,482] )[482,483] ;[483,484] end=485
```

## parses: tree

```
Program[0,485] sourceType="module"
  body[0]: FunctionDeclaration[0,139]
    id: Identifier[9,17] name="constant"
    body: BlockStatement[20,139]
      body[0]: VariableDeclaration[23,71] kind="const"
        declarations: VariableDeclarator[29,70]
          id: Identifier[29,30] name="f"
          init: FunctionExpression[33,70]
            id: Identifier[42,47] name="named"
            body: BlockStatement[50,70]
              body: ReturnStatement[54,67]
                argument: Identifier[61,66] name="named"
      body[1]: FunctionDeclaration[73,108]
        id: Identifier[82,87] name="check"
        body: BlockStatement[90,108]
          body: ReturnStatement[94,105]
            argument: CallExpression[101,104]
              callee: Identifier[101,102] name="f"
      body[2]: ReturnStatement[110,137]
        argument: BinaryExpression[117,136] operator="==="
          left: CallExpression[117,124]
            callee: Identifier[117,122] name="check"
          right: CallExpression[129,136]
            callee: Identifier[129,134] name="check"
  body[1]: ExpressionStatement[140,164]
    expression: CallExpression[140,163]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: CallExpression[152,162]
        callee: Identifier[152,160] name="constant"
  body[2]: FunctionDeclaration[165,302]
    id: Identifier[174,182] name="changing"
    body: BlockStatement[185,302]
      body[0]: VariableDeclaration[188,234] kind="let"
        declarations: VariableDeclarator[192,233]
          id: Identifier[192,193] name="f"
          init: FunctionExpression[196,233]
            id: Identifier[205,210] name="named"
            body: BlockStatement[213,233]
              body: ReturnStatement[217,230]
                argument: Identifier[224,229] name="named"
      body[1]: FunctionDeclaration[236,271]
        id: Identifier[245,250] name="check"
        body: BlockStatement[253,271]
          body: ReturnStatement[257,268]
            argument: CallExpression[264,267]
              callee: Identifier[264,265] name="f"
      body[2]: ReturnStatement[273,300]
        argument: BinaryExpression[280,299] operator="==="
          left: CallExpression[280,287]
            callee: Identifier[280,285] name="check"
          right: CallExpression[292,299]
            callee: Identifier[292,297] name="check"
  body[3]: ExpressionStatement[303,327]
    expression: CallExpression[303,326]
      callee: MemberExpression[303,314]
        object: Identifier[303,310] name="console"
        property: Identifier[311,314] name="log"
      arguments: CallExpression[315,325]
        callee: Identifier[315,323] name="changing"
  body[4]: FunctionDeclaration[328,462]
    id: Identifier[337,342] name="plain"
    body: BlockStatement[345,462]
      body[0]: VariableDeclaration[348,394] kind="var"
        declarations: VariableDeclarator[352,393]
          id: Identifier[352,353] name="f"
          init: FunctionExpression[356,393]
            id: Identifier[365,370] name="named"
            body: BlockStatement[373,393]
              body: ReturnStatement[377,390]
                argument: Identifier[384,389] name="named"
      body[1]: FunctionDeclaration[396,431]
        id: Identifier[405,410] name="check"
        body: BlockStatement[413,431]
          body: ReturnStatement[417,428]
            argument: CallExpression[424,427]
              callee: Identifier[424,425] name="f"
      body[2]: ReturnStatement[433,460]
        argument: BinaryExpression[440,459] operator="==="
          left: CallExpression[440,447]
            callee: Identifier[440,445] name="check"
          right: CallExpression[452,459]
            callee: Identifier[452,457] name="check"
  body[5]: ExpressionStatement[463,484]
    expression: CallExpression[463,483]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,482]
        callee: Identifier[475,480] name="plain"
```

## prints {"mode":"beautify"}: code

```
function constant() {
  const f =
    function named() {
      return named;
    };
  function check() {
    return f();
  }
  return check() === check();
}
console.log(constant());
function changing() {
  let f =
    function named() {
      return named;
    };
  function check() {
    return f();
  }
  return check() === check();
}
console.log(changing());
function plain() {
  var f =
    function named() {
      return named;
    };
  function check() {
    return f();
  }
  return check() === check();
}
console.log(plain());
```

## prints {"mode":"minify"}: code

```
function constant(){const f=function named(){return named};function check(){return f()}return check()===check()}console.log(constant());function changing(){let f=function named(){return named};function check(){return f()}return check()===check()}console.log(changing());function plain(){var f=function named(){return named};function check(){return f()}return check()===check()}console.log(plain());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){let f=function named(){return named};function check(){return f()}return check()===check()}()),console.log(function(){let f=function named(){return named};function check(){return f()}return check()===check()}()),console.log(function(){var f=function named(){return named};function check(){return f()}return check()===check()}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function constant(){let f=function named(){return named};function check(){return f()}return check()===check()}console.log(constant());function changing(){let f=function named(){return named};function check(){return f()}return check()===check()}console.log(changing());function plain(){var f=function named(){return named};function check(){return f()}return check()===check()}console.log(plain());
```

## prints {"mode":"copy"}: code

```
function constant() {
	const f = function named() {
		return named;
	};
	function check() {
		return f();
	}
	return check() === check();
}
console.log(constant());
function changing() {
	let f = function named() {
		return named;
	};
	function check() {
		return f();
	}
	return check() === check();
}
console.log(changing());
function plain() {
	var f = function named() {
		return named;
	};
	function check() {
		return f();
	}
	return check() === check();
}
console.log(plain());

```
