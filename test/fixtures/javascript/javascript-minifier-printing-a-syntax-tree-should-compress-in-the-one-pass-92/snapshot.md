## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] var[18,21] name[22,23] =[24,25] ([26,27] {[27,28] ...[29,32] name[32,33] }[34,35] )[35,36] .[36,37] name[37,38] ,[38,39] name[40,41] =[42,43] ([44,45] name[45,46] &&[47,49] {[50,51] }[51,52] )[52,53] .[53,54] name[54,55] ,[55,56] name[57,58] =[59,60] ([61,62] name[62,63] ?.[63,65] name[65,66] )[66,67] .[67,68] name[68,69] ,[69,70] name[71,72] =[73,74] ([75,76] function[76,84] ([84,85] )[85,86] {[86,87] }[87,88] )[88,89] .[89,90] name[90,99] .[99,100] name[100,101] ,[101,102] name[103,104] =[105,106] ([107,108] name[108,109] _=[110,112] num[113,114] )[114,115] .[115,116] name[116,117] ,[117,118] name[119,120] =[121,122] ([123,124] name[124,125] =[126,127] {[128,129] }[129,130] )[130,131] .[131,132] name[132,133] ,[133,134] name[135,136] =[137,138] [[139,140] num[140,141] ][141,142] [[142,143] name[143,144] ([144,145] )[145,146] ][146,147] ,[147,148] name[149,150] =[151,152] [[153,154] num[154,155] ][155,156] [[156,157] num[157,158] ][158,159] ,[159,160] name[161,162] =[163,164] delete[165,171] name[172,173] .[173,174] name[174,175] ,[175,176] name[177,178] =[179,180] ([181,182] name[182,183] ?[184,185] name[186,187] :[188,189] {[190,191] }[191,192] )[192,193] .[193,194] name[194,195] ,[195,196] name[197,198] =[199,200] ([201,202] ([202,203] )[203,204] =>[205,207] num[208,209] )[209,210] .[210,211] name[211,220] .[220,221] name[221,222] ,[222,223] name[224,225] =[226,227] ([228,229] class[229,234] {[235,236] }[236,237] )[237,238] .[238,239] name[239,248] .[248,249] name[249,250] ,[250,251] name[252,253] =[254,255] ([256,257] {[257,258] }[258,259] ||[260,262] name[263,264] )[264,265] .[265,266] name[266,267] ,[267,268] name[269,270] =[271,272] ([273,274] num[274,275] &&[276,278] {[279,280] }[280,281] )[281,282] .[282,283] name[283,284] ;[284,285] }[286,287] end=287
```

## parses: tree

```
Program[0,287] sourceType="module"
  body: FunctionDeclaration[0,287]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[14,15] name="a"
    body: BlockStatement[16,287]
      body: VariableDeclaration[18,285] kind="var"
        declarations[0]: VariableDeclarator[22,38]
          id: Identifier[22,23] name="b"
          init: MemberExpression[26,38]
            object: ObjectExpression[27,35]
              properties: SpreadElement[29,33]
                argument: Identifier[32,33] name="o"
            property: Identifier[37,38] name="x"
        declarations[1]: VariableDeclarator[40,55]
          id: Identifier[40,41] name="c"
          init: MemberExpression[44,55]
            object: LogicalExpression[45,52] operator="&&"
              left: Identifier[45,46] name="o"
              right: ObjectExpression[50,52]
            property: Identifier[54,55] name="x"
        declarations[2]: VariableDeclarator[57,69]
          id: Identifier[57,58] name="d"
          init: MemberExpression[61,69]
            object: ChainExpression[62,66]
              expression: MemberExpression[62,66] optional
                object: Identifier[62,63] name="o"
                property: Identifier[65,66] name="p"
            property: Identifier[68,69] name="x"
        declarations[3]: VariableDeclarator[71,101]
          id: Identifier[71,72] name="e"
          init: MemberExpression[75,101]
            object: MemberExpression[75,99]
              object: FunctionExpression[76,88]
                body: BlockStatement[86,88]
              property: Identifier[90,99] name="prototype"
            property: Identifier[100,101] name="x"
        declarations[4]: VariableDeclarator[103,117]
          id: Identifier[103,104] name="h"
          init: MemberExpression[107,117]
            object: AssignmentExpression[108,114] operator="+="
              left: Identifier[108,109] name="o"
              right: Literal[113,114] value=1 raw="1"
            property: Identifier[116,117] name="x"
        declarations[5]: VariableDeclarator[119,133]
          id: Identifier[119,120] name="i"
          init: MemberExpression[123,133]
            object: AssignmentExpression[124,130] operator="="
              left: Identifier[124,125] name="o"
              right: ObjectExpression[128,130]
            property: Identifier[132,133] name="y"
        declarations[6]: VariableDeclarator[135,147]
          id: Identifier[135,136] name="j"
          init: MemberExpression[139,147] computed
            object: ArrayExpression[139,142]
              elements: Literal[140,141] value=1 raw="1"
            property: CallExpression[143,146]
              callee: Identifier[143,144] name="a"
        declarations[7]: VariableDeclarator[149,159]
          id: Identifier[149,150] name="k"
          init: MemberExpression[153,159] computed
            object: ArrayExpression[153,156]
              elements: Literal[154,155] value=1 raw="1"
            property: Literal[157,158] value=0 raw="0"
        declarations[8]: VariableDeclarator[161,175]
          id: Identifier[161,162] name="l"
          init: UnaryExpression[165,175] prefix operator="delete"
            argument: MemberExpression[172,175]
              object: Identifier[172,173] name="o"
              property: Identifier[174,175] name="x"
        declarations[9]: VariableDeclarator[177,195]
          id: Identifier[177,178] name="m"
          init: MemberExpression[181,195]
            object: ConditionalExpression[182,192]
              test: Identifier[182,183] name="a"
              consequent: Identifier[186,187] name="o"
              alternate: ObjectExpression[190,192]
            property: Identifier[194,195] name="x"
        declarations[10]: VariableDeclarator[197,222]
          id: Identifier[197,198] name="n"
          init: MemberExpression[201,222]
            object: MemberExpression[201,220]
              object: ArrowFunctionExpression[202,209] expression
                body: Literal[208,209] value=1 raw="1"
              property: Identifier[211,220] name="prototype"
            property: Identifier[221,222] name="x"
        declarations[11]: VariableDeclarator[224,250]
          id: Identifier[224,225] name="p"
          init: MemberExpression[228,250]
            object: MemberExpression[228,248]
              object: ClassExpression[229,237]
                body: ClassBody[235,237]
              property: Identifier[239,248] name="prototype"
            property: Identifier[249,250] name="x"
        declarations[12]: VariableDeclarator[252,267]
          id: Identifier[252,253] name="q"
          init: MemberExpression[256,267]
            object: LogicalExpression[257,264] operator="||"
              left: ObjectExpression[257,259]
              right: Identifier[263,264] name="o"
            property: Identifier[266,267] name="x"
        declarations[13]: VariableDeclarator[269,284]
          id: Identifier[269,270] name="r"
          init: MemberExpression[273,284]
            object: LogicalExpression[274,281] operator="&&"
              left: Literal[274,275] value=1 raw="1"
              right: ObjectExpression[279,281]
            property: Identifier[283,284] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(o, a) {
  var b = { ...o }.x,
  c = (o && {}).x,
  d = (o?.p).x,
  e = function () {}.prototype.x,
  h = (o += 1).x,
  i = (o = {}).y,
  j = [1][a()],
  k = [1][0],
  l = delete o.x,
  m = (a ? o : {}).x,
  n = (() => 1).prototype.x,
  p = class {}.prototype.x,
  q = ({} || o).x,
  r = (1 && {}).x;
}
```

## prints {"mode":"minify"}: code

```
function f(o,a){var b={...o}.x,c=(o&&{}).x,d=(o?.p).x,e=function(){}.prototype.x,h=(o+=1).x,i=(o={}).y,j=[1][a()],k=[1][0],l=delete o.x,m=(a?o:{}).x,n=(()=>1).prototype.x,p=class{}.prototype.x,q=({}||o).x,r=(1&&{}).x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o,x){({...o}).x,(o&&{}).x,(o?.p).x,(o+=1).x,(o={}).y,[1][x()],delete o.x,(x?o:{}).x,(()=>1).prototype.x,({}).x}
```

## prints {"mode":"copy"}: code

```
function f(o, a){ var b = ({ ...o }).x, c = (o && {}).x, d = (o?.p).x, e = (function(){}).prototype.x, h = (o += 1).x, i = (o = {}).y, j = [1][a()], k = [1][0], l = delete o.x, m = (a ? o : {}).x, n = (() => 1).prototype.x, p = (class {}).prototype.x, q = ({} || o).x, r = (1 && {}).x; }
```
