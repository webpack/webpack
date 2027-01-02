## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[16,17] function[18,26] name[27,32] ([32,33] )[33,34] {[34,35] }[35,36] function[37,45] name[46,51] ([51,52] )[52,53] {[53,54] }[54,55] class[56,61] name[62,63] {[64,65] }[65,66] class[67,72] name[73,74] {[75,76] }[76,77] var[78,81] name[82,88] =[89,90] function[91,99] ([99,100] )[100,101] {[101,102] }[102,103] ,[103,104] name[105,111] =[112,113] ([114,115] )[115,116] =>[117,119] num[120,121] ,[121,122] name[123,128] =[129,130] function[131,139] name[140,141] ([141,142] )[142,143] {[143,144] }[144,145] ,[145,146] [[147,148] name[148,149] ][149,150] =[151,152] [[153,154] ][154,155] ,[155,156] name[157,158] ;[158,159] name[160,163] name[164,168] =[169,170] class[171,176] {[177,178] }[178,179] ,[179,180] name[181,185] =[186,187] class[188,193] {[194,195] }[195,196] ,[196,197] name[198,199] =[200,201] class[202,207] name[208,209] {[210,211] }[211,212] ,[212,213] name[214,215] =[216,217] num[218,219] ;[219,220] return[221,227] [[228,229] name[229,234] ,[234,235] name[236,241] ,[241,242] name[243,244] ,[244,245] name[246,247] ,[247,248] name[249,255] ,[255,256] name[257,263] ,[263,264] name[265,270] ,[270,271] name[272,273] ,[273,274] name[275,276] ,[276,277] name[278,282] ,[282,283] name[284,288] ,[288,289] name[290,291] ,[291,292] name[293,294] ][294,295] }[296,297] name[298,303] ([303,304] )[304,305] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: FunctionDeclaration[0,297]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[16,297]
      body[0]: FunctionDeclaration[18,36]
        id: Identifier[27,32] name="inner"
        body: BlockStatement[34,36]
      body[1]: FunctionDeclaration[37,55]
        id: Identifier[46,51] name="other"
        body: BlockStatement[53,55]
      body[2]: ClassDeclaration[56,66]
        id: Identifier[62,63] name="K"
        body: ClassBody[64,66]
      body[3]: ClassDeclaration[67,77]
        id: Identifier[73,74] name="L"
        body: ClassBody[75,77]
      body[4]: VariableDeclaration[78,159] kind="var"
        declarations[0]: VariableDeclarator[82,103]
          id: Identifier[82,88] name="keepFn"
          init: FunctionExpression[91,103]
            body: BlockStatement[101,103]
        declarations[1]: VariableDeclarator[105,121]
          id: Identifier[105,111] name="dropFn"
          init: ArrowFunctionExpression[114,121] expression
            body: Literal[120,121] value=1 raw="1"
        declarations[2]: VariableDeclarator[123,145]
          id: Identifier[123,128] name="named"
          init: FunctionExpression[131,145]
            id: Identifier[140,141] name="n"
            body: BlockStatement[143,145]
        declarations[3]: VariableDeclarator[147,155]
          id: ArrayPattern[147,150]
            elements: Identifier[148,149] name="d"
          init: ArrayExpression[153,155]
        declarations[4]: VariableDeclarator[157,158]
          id: Identifier[157,158] name="u"
      body[5]: VariableDeclaration[160,220] kind="let"
        declarations[0]: VariableDeclarator[164,179]
          id: Identifier[164,168] name="KCls"
          init: ClassExpression[171,179]
            body: ClassBody[177,179]
        declarations[1]: VariableDeclarator[181,196]
          id: Identifier[181,185] name="LCls"
          init: ClassExpression[188,196]
            body: ClassBody[194,196]
        declarations[2]: VariableDeclarator[198,212]
          id: Identifier[198,199] name="M"
          init: ClassExpression[202,212]
            id: Identifier[208,209] name="N"
            body: ClassBody[210,212]
        declarations[3]: VariableDeclarator[214,219]
          id: Identifier[214,215] name="y"
          init: Literal[218,219] value=1 raw="1"
      body[6]: ReturnStatement[221,295]
        argument: ArrayExpression[228,295]
          elements[0]: Identifier[229,234] name="inner"
          elements[1]: Identifier[236,241] name="other"
          elements[2]: Identifier[243,244] name="K"
          elements[3]: Identifier[246,247] name="L"
          elements[4]: Identifier[249,255] name="keepFn"
          elements[5]: Identifier[257,263] name="dropFn"
          elements[6]: Identifier[265,270] name="named"
          elements[7]: Identifier[272,273] name="d"
          elements[8]: Identifier[275,276] name="u"
          elements[9]: Identifier[278,282] name="KCls"
          elements[10]: Identifier[284,288] name="LCls"
          elements[11]: Identifier[290,291] name="M"
          elements[12]: Identifier[293,294] name="y"
  body[1]: ExpressionStatement[298,305]
    expression: CallExpression[298,305]
      callee: Identifier[298,303] name="outer"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function inner() {}
  function other() {}
  class K {}
  class L {}
  var keepFn = function () {},
  dropFn = () => 1,
  named = function n() {},
  [d] = [],
  u;
  let KCls = class {}, LCls = class {}, M = class N {}, y = 1;
  return [inner, other, K, L, keepFn, dropFn, named, d, u, KCls, LCls, M, y];
}
outer();
```

## prints {"mode":"minify"}: code

```
function outer(){function inner(){}function other(){}class K{}class L{}var keepFn=function(){},dropFn=()=>1,named=function n(){},[d]=[],u;let KCls=class{},LCls=class{},M=class N{},y=1;return[inner,other,K,L,keepFn,dropFn,named,d,u,KCls,LCls,M,y]}outer();
```

## prints {"mode":"minify","compress":false,"mangle":{"keep_fnames":{"regexp":"inner|keepFn"},"keep_classnames":{"regexp":"K"}}}: code

```
function outer(){function inner(){}function n(){}class K{}class e{}var keepFn=function(){},s=()=>1,o=function n(){},[r]=[],t;let KCls=class{},c=class{},l=class n{},u=1;return[inner,n,K,e,keepFn,s,o,r,t,KCls,c,l,u]}outer();
```

## prints {"mode":"copy"}: code

```
function outer(){ function inner(){} function other(){} class K {} class L {} var keepFn = function(){}, dropFn = () => 1, named = function n(){}, [d] = [], u; let KCls = class {}, LCls = class {}, M = class N {}, y = 1; return [inner, other, K, L, keepFn, dropFn, named, d, u, KCls, LCls, M, y] } outer()
```
