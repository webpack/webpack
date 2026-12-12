## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] ([11,12] name[12,13] ++/--[13,15] ,[15,16] null[17,21] )[21,22] ?.[22,24] name[24,30] ;[30,31] ([32,33] name[33,34] ++/--[34,36] ,[36,37] null[38,42] )[42,43] ?.[43,45] name[45,46] .[46,47] name[47,48] ,[48,49] ([50,51] name[51,52] ++/--[52,54] ,[54,55] void[56,60] num[61,62] )[62,63] ?.[63,65] ([65,66] name[66,67] ++/--[67,69] )[69,70] ;[70,71] ([72,73] name[73,74] ++/--[74,76] ,[76,77] null[78,82] )[82,83] ?.[83,85] [[85,86] name[86,87] ++/--[87,89] ][89,90] .[90,91] name[91,92] ?.[92,94] ([94,95] name[95,96] ++/--[96,98] )[98,99] ;[99,100] var[101,104] name[105,109] =[110,111] ([112,113] name[113,114] ++/--[114,116] ,[116,117] null[118,122] )[122,123] ?.[123,125] name[125,126] ;[126,127] ([128,129] name[129,130] ++/--[130,132] ,[132,133] {[134,135] }[135,136] )[136,137] ?.[137,139] name[139,140] ;[140,141] const[142,147] name[148,151] =[152,153] {[154,155] name[156,159] :[159,160] num[161,163] }[164,165] ;[165,166] const[167,172] name[173,176] =[177,178] name[179,182] .[182,183] name[183,186] ?.[186,188] name[188,196] ([196,197] )[197,198] ;[198,199] name[200,207] .[207,208] name[208,211] ([211,212] name[212,213] ,[213,214] name[215,219] ,[219,220] name[221,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="i"
      init: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,31]
    expression: ChainExpression[11,30]
      expression: MemberExpression[11,30] optional
        object: SequenceExpression[12,21]
          expressions[0]: UpdateExpression[12,15] operator="++"
            argument: Identifier[12,13] name="i"
          expressions[1]: Literal[17,21] raw="null"
        property: Identifier[24,30] name="unused"
  body[2]: ExpressionStatement[32,71]
    expression: SequenceExpression[32,70]
      expressions[0]: ChainExpression[32,48]
        expression: MemberExpression[32,48]
          object: MemberExpression[32,46] optional
            object: SequenceExpression[33,42]
              expressions[0]: UpdateExpression[33,36] operator="++"
                argument: Identifier[33,34] name="i"
              expressions[1]: Literal[38,42] raw="null"
            property: Identifier[45,46] name="a"
          property: Identifier[47,48] name="b"
      expressions[1]: ChainExpression[50,70]
        expression: CallExpression[50,70] optional
          callee: SequenceExpression[51,62]
            expressions[0]: UpdateExpression[51,54] operator="++"
              argument: Identifier[51,52] name="i"
            expressions[1]: UnaryExpression[56,62] prefix operator="void"
              argument: Literal[61,62] value=0 raw="0"
          arguments: UpdateExpression[66,69] operator="++"
            argument: Identifier[66,67] name="i"
  body[3]: ExpressionStatement[72,100]
    expression: ChainExpression[72,99]
      expression: CallExpression[72,99] optional
        callee: MemberExpression[72,92]
          object: MemberExpression[72,90] computed optional
            object: SequenceExpression[73,82]
              expressions[0]: UpdateExpression[73,76] operator="++"
                argument: Identifier[73,74] name="i"
              expressions[1]: Literal[78,82] raw="null"
            property: UpdateExpression[86,89] operator="++"
              argument: Identifier[86,87] name="i"
          property: Identifier[91,92] name="c"
        arguments: UpdateExpression[95,98] operator="++"
          argument: Identifier[95,96] name="i"
  body[4]: VariableDeclaration[101,127] kind="var"
    declarations: VariableDeclarator[105,126]
      id: Identifier[105,109] name="kept"
      init: ChainExpression[112,126]
        expression: MemberExpression[112,126] optional
          object: SequenceExpression[113,122]
            expressions[0]: UpdateExpression[113,116] operator="++"
              argument: Identifier[113,114] name="i"
            expressions[1]: Literal[118,122] raw="null"
          property: Identifier[125,126] name="d"
  body[5]: ExpressionStatement[128,141]
    expression: ChainExpression[128,140]
      expression: MemberExpression[128,140] optional
        object: SequenceExpression[129,136]
          expressions[0]: UpdateExpression[129,132] operator="++"
            argument: Identifier[129,130] name="i"
          expressions[1]: ObjectExpression[134,136]
        property: Identifier[139,140] name="e"
  body[6]: VariableDeclaration[142,166] kind="const"
    declarations: VariableDeclarator[148,165]
      id: Identifier[148,151] name="obj"
      init: ObjectExpression[154,165]
        properties: Property[156,163] kind="init"
          key: Identifier[156,159] name="key"
          value: Literal[161,163] value=42 raw="42"
  body[7]: VariableDeclaration[167,199] kind="const"
    declarations: VariableDeclarator[173,198]
      id: Identifier[173,176] name="val"
      init: ChainExpression[179,198]
        expression: CallExpression[179,198]
          callee: MemberExpression[179,196] optional
            object: MemberExpression[179,186]
              object: Identifier[179,182] name="obj"
              property: Identifier[183,186] name="key"
            property: Identifier[188,196] name="toString"
  body[8]: ExpressionStatement[200,226]
    expression: CallExpression[200,225]
      callee: MemberExpression[200,211]
        object: Identifier[200,207] name="console"
        property: Identifier[208,211] name="log"
      arguments[0]: Identifier[212,213] name="i"
      arguments[1]: Identifier[215,219] name="kept"
      arguments[2]: Identifier[221,224] name="val"
```

## prints {"mode":"beautify"}: code

```
var i = 0;
(i++, null)?.unused;
(i++, null)?.a.b, (i++, void 0)?.(i++);
(i++, null)?.[i++].c?.(i++);
var kept = (i++, null)?.d;
(i++, {})?.e;
const obj = { key: 42 };
const val = obj.key?.toString();
console.log(i, kept, val);
```

## prints {"mode":"minify"}: code

```
var i=0;(i++,null)?.unused;(i++,null)?.a.b,(i++,void 0)?.(i++);(i++,null)?.[i++].c?.(i++);var kept=(i++,null)?.d;(i++,{})?.e;const obj={key:42};const val=obj.key?.toString();console.log(i,kept,val);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var i=0;i++,i++,i++,i++;var l=(i++,null)?.d;(i++,{}).e;let n=42..toString();console.log(i,l,n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var i=0;i++,i++,i++,i++;var kept=(i++,null)?.d;(i++,{}).e;const obj={key:42},val=obj.key?.toString();console.log(i,kept,val);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var i=0;i++,i++,i++,i++;var kept=(i++,null)?.d;(i++,{}).e;let val=42..toString();console.log(i,kept,val);
```

## prints {"mode":"copy"}: code

```
var i = 0;
(i++, null)?.unused;
(i++, null)?.a.b, (i++, void 0)?.(i++);
(i++, null)?.[i++].c?.(i++);
var kept = (i++, null)?.d;
(i++, {})?.e;
const obj = { key: 42 };
const val = obj.key?.toString();
console.log(i, kept, val);

```
