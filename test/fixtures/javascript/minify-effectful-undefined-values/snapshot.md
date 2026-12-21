## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] )[24,25] {[26,27] name[32,35] name[36,41] =[42,43] num[44,45] ;[45,46] function[51,59] name[60,61] ([61,62] )[62,63] {[64,65] var[74,77] name[78,79] =[80,81] ([82,83] name[83,88] =[89,90] num[91,92] +/-[93,94] name[95,100] ,[100,101] void[102,106] ([107,108] name[108,113] =[114,115] num[116,117] +/-[118,119] name[120,125] )[125,126] )[126,127] ;[127,128] name[137,138] &&[139,141] name[142,143] [[143,144] num[144,145] ][145,146] ;[146,147] }[152,153] name[158,159] ([159,160] )[160,161] ;[161,162] return[167,173] name[174,179] ;[179,180] }[181,182] function[183,191] name[192,200] ([200,201] )[201,202] {[203,204] name[209,212] name[213,216] ;[216,217] const[222,227] name[228,231] =[232,233] ([234,235] ([235,236] )[236,237] =>[238,240] {[241,242] name[243,246] =[247,248] {[249,250] }[250,251] ;[251,252] }[253,254] )[254,255] ([255,256] )[256,257] ;[257,258] name[263,266] .[266,267] name[267,270] =[271,272] name[273,276] ;[276,277] return[282,288] name[289,292] ;[292,293] }[294,295] function[296,304] name[305,313] ([313,314] )[314,315] {[316,317] var[322,325] name[326,329] ;[329,330] var[335,338] name[339,342] =[343,344] ([345,346] ([346,347] )[347,348] =>[349,351] {[352,353] name[354,357] =[358,359] num[360,361] ;[361,362] }[363,364] )[364,365] ([365,366] )[366,367] ;[367,368] name[373,383] [[383,384] name[384,391] .[391,392] name[392,395] ([395,396] name[396,399] )[399,400] ][400,401] =[402,403] name[404,407] ;[407,408] }[409,410] const[411,416] name[417,423] =[424,425] name[426,434] ([434,435] )[435,436] ;[436,437] name[438,445] .[445,446] name[446,449] ([449,450] name[450,464] ([464,465] )[465,466] ,[466,467] name[468,474] .[474,475] name[475,484] .[484,485] name[485,499] .[499,500] name[500,504] ([504,505] name[505,511] ,[511,512] string[513,518|514,517]="bar" )[518,519] ,[519,520] name[521,527] .[527,528] name[528,531] )[531,532] ;[532,533] name[534,542] ([542,543] )[543,544] ;[544,545] end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: FunctionDeclaration[0,182]
    id: Identifier[9,23] name="sequenceResult"
    body: BlockStatement[26,182]
      body[0]: VariableDeclaration[32,46] kind="let"
        declarations: VariableDeclarator[36,45]
          id: Identifier[36,41] name="count"
          init: Literal[44,45] value=0 raw="0"
      body[1]: FunctionDeclaration[51,153]
        id: Identifier[60,61] name="f"
        body: BlockStatement[64,153]
          body[0]: VariableDeclaration[74,128] kind="var"
            declarations: VariableDeclarator[78,127]
              id: Identifier[78,79] name="b"
              init: SequenceExpression[83,126]
                expressions[0]: AssignmentExpression[83,100] operator="="
                  left: Identifier[83,88] name="count"
                  right: BinaryExpression[91,100] operator="+"
                    left: Literal[91,92] value=1 raw="1"
                    right: Identifier[95,100] name="count"
                expressions[1]: UnaryExpression[102,126] prefix operator="void"
                  argument: AssignmentExpression[108,125] operator="="
                    left: Identifier[108,113] name="count"
                    right: BinaryExpression[116,125] operator="+"
                      left: Literal[116,117] value=1 raw="1"
                      right: Identifier[120,125] name="count"
          body[1]: ExpressionStatement[137,147]
            expression: LogicalExpression[137,146] operator="&&"
              left: Identifier[137,138] name="b"
              right: MemberExpression[142,146] computed
                object: Identifier[142,143] name="b"
                property: Literal[144,145] value=0 raw="0"
      body[2]: ExpressionStatement[158,162]
        expression: CallExpression[158,161]
          callee: Identifier[158,159] name="f"
      body[3]: ReturnStatement[167,180]
        argument: Identifier[174,179] name="count"
  body[1]: FunctionDeclaration[183,295]
    id: Identifier[192,200] name="localLet"
    body: BlockStatement[203,295]
      body[0]: VariableDeclaration[209,217] kind="let"
        declarations: VariableDeclarator[213,216]
          id: Identifier[213,216] name="foo"
      body[1]: VariableDeclaration[222,258] kind="const"
        declarations: VariableDeclarator[228,257]
          id: Identifier[228,231] name="bar"
          init: CallExpression[234,257]
            callee: ArrowFunctionExpression[235,254]
              body: BlockStatement[241,254]
                body: ExpressionStatement[243,252]
                  expression: AssignmentExpression[243,251] operator="="
                    left: Identifier[243,246] name="foo"
                    right: ObjectExpression[249,251]
      body[2]: ExpressionStatement[263,277]
        expression: AssignmentExpression[263,276] operator="="
          left: MemberExpression[263,270]
            object: Identifier[263,266] name="foo"
            property: Identifier[267,270] name="bar"
          right: Identifier[273,276] name="bar"
      body[3]: ReturnStatement[282,293]
        argument: Identifier[289,292] name="foo"
  body[2]: FunctionDeclaration[296,410]
    id: Identifier[305,313] name="localVar"
    body: BlockStatement[316,410]
      body[0]: VariableDeclaration[322,330] kind="var"
        declarations: VariableDeclarator[326,329]
          id: Identifier[326,329] name="foo"
      body[1]: VariableDeclaration[335,368] kind="var"
        declarations: VariableDeclarator[339,367]
          id: Identifier[339,342] name="bar"
          init: CallExpression[345,367]
            callee: ArrowFunctionExpression[346,364]
              body: BlockStatement[352,364]
                body: ExpressionStatement[354,362]
                  expression: AssignmentExpression[354,361] operator="="
                    left: Identifier[354,357] name="foo"
                    right: Literal[360,361] value=1 raw="1"
      body[2]: ExpressionStatement[373,408]
        expression: AssignmentExpression[373,407] operator="="
          left: MemberExpression[373,401] computed
            object: Identifier[373,383] name="globalThis"
            property: CallExpression[384,400]
              callee: MemberExpression[384,395]
                object: Identifier[384,391] name="console"
                property: Identifier[392,395] name="log"
              arguments: Identifier[396,399] name="foo"
          right: Identifier[404,407] name="bar"
  body[3]: VariableDeclaration[411,437] kind="const"
    declarations: VariableDeclarator[417,436]
      id: Identifier[417,423] name="result"
      init: CallExpression[426,436]
        callee: Identifier[426,434] name="localLet"
  body[4]: ExpressionStatement[438,533]
    expression: CallExpression[438,532]
      callee: MemberExpression[438,449]
        object: Identifier[438,445] name="console"
        property: Identifier[446,449] name="log"
      arguments[0]: CallExpression[450,466]
        callee: Identifier[450,464] name="sequenceResult"
      arguments[1]: CallExpression[468,519]
        callee: MemberExpression[468,504]
          object: MemberExpression[468,499]
            object: MemberExpression[468,484]
              object: Identifier[468,474] name="Object"
              property: Identifier[475,484] name="prototype"
            property: Identifier[485,499] name="hasOwnProperty"
          property: Identifier[500,504] name="call"
        arguments[0]: Identifier[505,511] name="result"
        arguments[1]: Literal[513,518] value="bar" raw="\"bar\""
      arguments[2]: MemberExpression[521,531]
        object: Identifier[521,527] name="result"
        property: Identifier[528,531] name="bar"
  body[5]: ExpressionStatement[534,545]
    expression: CallExpression[534,544]
      callee: Identifier[534,542] name="localVar"
```

## prints {"mode":"beautify"}: code

```
function sequenceResult() {
  let count = 0;
  function f() {
    var b = (count = 1 + count, void (count = 1 + count));
    b && b[0];
  }
  f();
  return count;
}
function localLet() {
  let foo;
  const bar =
    (
      () => {
        foo = {};
      }
    )();
  foo.bar = bar;
  return foo;
}
function localVar() {
  var foo;
  var bar =
    (
      () => {
        foo = 1;
      }
    )();
  globalThis[console.log(foo)] = bar;
}
const result = localLet();
console.log(
  sequenceResult(),
  Object.prototype.hasOwnProperty.call(result, "bar"),
  result.bar
);
localVar();
```

## prints {"mode":"minify"}: code

```
function sequenceResult(){let count=0;function f(){var b=(count=1+count,void(count=1+count));b&&b[0]}f();return count}function localLet(){let foo;const bar=(()=>{foo={}})();foo.bar=bar;return foo}function localVar(){var foo;var bar=(()=>{foo=1})();globalThis[console.log(foo)]=bar}const result=localLet();console.log(sequenceResult(),Object.prototype.hasOwnProperty.call(result,"bar"),result.bar);localVar();
```

## prints {"mode":"minify","ecma":2020,"module":false,"mangle":false}: code

```
function sequenceResult(){let count=0;count=1+count,count=1+count;return count}function localLet(){let foo={};return foo.bar=void 0,foo}function localVar(){var foo;foo=1,globalThis[console.log(foo)]=void 0}const result=localLet();console.log(sequenceResult(),Object.prototype.hasOwnProperty.call(result,`bar`),result.bar),localVar();
```

## prints {"mode":"minify","ecma":2020,"module":false,"mangle":true}: code

```
function sequenceResult(){let l=0;l=1+l,l=1+l;return l}function localLet(){let l={};return l.bar=void 0,l}function localVar(){var l;l=1,globalThis[console.log(l)]=void 0}const result=localLet();console.log(sequenceResult(),Object.prototype.hasOwnProperty.call(result,`bar`),result.bar),localVar();
```

## prints {"mode":"copy"}: code

```
function sequenceResult() {
    let count = 0;
    function f() {
        var b = (count = 1 + count, void (count = 1 + count));
        b && b[0];
    }
    f();
    return count;
}
function localLet() {
    let foo;
    const bar = (() => { foo = {}; })();
    foo.bar = bar;
    return foo;
}
function localVar() {
    var foo;
    var bar = (() => { foo = 1; })();
    globalThis[console.log(foo)] = bar;
}
const result = localLet();
console.log(sequenceResult(), Object.prototype.hasOwnProperty.call(result, "bar"), result.bar);
localVar();

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function sequenceResult(){let count=0;count=1+count,count=1+count;return count}function localLet(){let foo={};return foo.bar=void 0,foo}function localVar(){var foo;foo=1,globalThis[console.log(foo)]=void 0}const result=localLet();console.log(sequenceResult(),Object.prototype.hasOwnProperty.call(result,`bar`),result.bar),localVar();
```
