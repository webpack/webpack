## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[14,15] ([15,16] )[16,17] ;[17,18] var[19,22] name[23,24] =[25,26] string[27,31|28,30]="z1" ,[31,32] name[33,34] =[35,36] string[37,41|38,40]="w2" ,[41,42] name[43,44] =[45,46] string[47,51|48,50]="v3" ;[51,52] function[53,61] name[62,63] ([63,64] )[64,65] {[65,66] return[67,73] name[74,75] }[76,77] name[78,79] ([79,80] function[80,88] ([88,89] )[89,90] {[90,91] return[92,98] name[99,100] }[101,102] ,[102,103] function[104,112] ([112,113] )[113,114] {[114,115] function[116,124] name[125,130] ([130,131] )[131,132] {[132,133] return[134,140] name[141,142] }[143,144] return[145,151] name[152,157] }[158,159] )[159,160] ;[160,161] return[162,168] name[169,170] }[171,172] function[173,181] name[182,183] ([183,184] name[184,185] )[185,186] {[186,187] function[188,196] name[197,198] ([198,199] name[199,200] )[200,201] {[201,202] return[203,209] name[210,211] +/-[212,213] name[214,215] }[216,217] const[218,223] name[224,225] =[226,227] function[228,236] ([236,237] )[237,238] {[238,239] return[240,246] this[247,251] }[252,253] ,[253,254] name[255,256] =[257,258] ([259,260] )[260,261] =>[262,264] this[265,269] ;[269,270] return[271,277] [[278,279] function[279,287] ([287,288] name[288,289] )[289,290] {[290,291] return[292,298] name[299,300] ([300,301] name[301,302] )[302,303] }[304,305] ,[305,306] function[307,315] ([315,316] )[316,317] {[317,318] return[319,325] name[326,327] ([327,328] )[328,329] }[330,331] ,[331,332] function[333,341] ([341,342] )[342,343] {[343,344] return[345,351] name[352,353] ([353,354] )[354,355] }[356,357] ][357,358] }[359,360] end=360
```

## parses: tree

```
Program[0,360] sourceType="module"
  body[0]: FunctionDeclaration[0,172]
    id: Identifier[9,10] name="u"
    body: BlockStatement[12,172]
      body[0]: ExpressionStatement[14,18]
        expression: CallExpression[14,17]
          callee: Identifier[14,15] name="g"
      body[1]: VariableDeclaration[19,52] kind="var"
        declarations[0]: VariableDeclarator[23,31]
          id: Identifier[23,24] name="z"
          init: Literal[27,31] value="z1" raw="\"z1\""
        declarations[1]: VariableDeclarator[33,41]
          id: Identifier[33,34] name="w"
          init: Literal[37,41] value="w2" raw="\"w2\""
        declarations[2]: VariableDeclarator[43,51]
          id: Identifier[43,44] name="v"
          init: Literal[47,51] value="v3" raw="\"v3\""
      body[2]: FunctionDeclaration[53,77]
        id: Identifier[62,63] name="k"
        body: BlockStatement[65,77]
          body: ReturnStatement[67,75]
            argument: Identifier[74,75] name="w"
      body[3]: ExpressionStatement[78,161]
        expression: CallExpression[78,160]
          callee: Identifier[78,79] name="h"
          arguments[0]: FunctionExpression[80,102]
            body: BlockStatement[90,102]
              body: ReturnStatement[92,100]
                argument: Identifier[99,100] name="z"
          arguments[1]: FunctionExpression[104,159]
            body: BlockStatement[114,159]
              body[0]: FunctionDeclaration[116,144]
                id: Identifier[125,130] name="inner"
                body: BlockStatement[132,144]
                  body: ReturnStatement[134,142]
                    argument: Identifier[141,142] name="v"
              body[1]: ReturnStatement[145,157]
                argument: Identifier[152,157] name="inner"
      body[4]: ReturnStatement[162,170]
        argument: Identifier[169,170] name="k"
  body[1]: FunctionDeclaration[173,360]
    id: Identifier[182,183] name="f"
    params: Identifier[184,185] name="o"
    body: BlockStatement[186,360]
      body[0]: FunctionDeclaration[188,217]
        id: Identifier[197,198] name="a"
        params: Identifier[199,200] name="e"
        body: BlockStatement[201,217]
          body: ReturnStatement[203,215]
            argument: BinaryExpression[210,215] operator="+"
              left: Identifier[210,211] name="e"
              right: Identifier[214,215] name="o"
      body[1]: VariableDeclaration[218,270] kind="const"
        declarations[0]: VariableDeclarator[224,253]
          id: Identifier[224,225] name="b"
          init: FunctionExpression[228,253]
            body: BlockStatement[238,253]
              body: ReturnStatement[240,251]
                argument: ThisExpression[247,251]
        declarations[1]: VariableDeclarator[255,269]
          id: Identifier[255,256] name="c"
          init: ArrowFunctionExpression[259,269] expression
            body: ThisExpression[265,269]
      body[2]: ReturnStatement[271,358]
        argument: ArrayExpression[278,358]
          elements[0]: FunctionExpression[279,305]
            params: Identifier[288,289] name="x"
            body: BlockStatement[290,305]
              body: ReturnStatement[292,303]
                argument: CallExpression[299,303]
                  callee: Identifier[299,300] name="a"
                  arguments: Identifier[301,302] name="x"
          elements[1]: FunctionExpression[307,331]
            body: BlockStatement[317,331]
              body: ReturnStatement[319,329]
                argument: CallExpression[326,329]
                  callee: Identifier[326,327] name="b"
          elements[2]: FunctionExpression[333,357]
            body: BlockStatement[343,357]
              body: ReturnStatement[345,355]
                argument: CallExpression[352,355]
                  callee: Identifier[352,353] name="c"
```

## prints {"mode":"beautify"}: code

```
function u() {
  g();
  var z = "z1", w = "w2", v = "v3";
  function k() {
    return w;
  }
  h(
    function() {
      return z;
    },
    function() {
      function inner() {
        return v;
      }
      return inner;
    }
  );
  return k;
}
function f(o) {
  function a(e) {
    return e + o;
  }
  const b =
    function() {
      return this;
    },
  c = () => this;
  return [
    function(x) {
      return a(x);
    },
    function() {
      return b();
    },
    function() {
      return c();
    }
  ];
}
```

## prints {"mode":"minify"}: code

```
function u(){g();var z="z1",w="w2",v="v3";function k(){return w}h(function(){return z},function(){function inner(){return v}return inner});return k}function f(o){function a(e){return e+o}const b=function(){return this},c=()=>this;return[function(x){return a(x)},function(){return b()},function(){return c()}]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function u(){return g(),h(function(){return"z1"},function(){return function(){return"v3"}}),function(){return"w2"}}function f(n){let r=()=>this;return[function(r){return r+n},function(){return function(){return this}()},function(){return r()}]}
```

## prints {"mode":"copy"}: code

```
function u(){ g(); var z = "z1", w = "w2", v = "v3"; function k(){ return w } h(function(){ return z }, function(){ function inner(){ return v } return inner }); return k } function f(o){ function a(e){ return e + o } const b = function(){ return this }, c = () => this; return [function(x){ return a(x) }, function(){ return b() }, function(){ return c() }] }
```
