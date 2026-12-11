## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] class[12,17] :[17,18] num[19,20] ,[20,21] function[22,30] :[30,31] num[32,33] }[34,35] ,[35,36] name[37,38] ;[38,39] name[40,41] =[42,43] ([44,45] name[45,48] ?.[48,50] class[50,55] )[55,56] /[57,58] num[59,60] ;[60,61] name[62,63] =[64,65] ([66,67] name[67,70] ?.[70,72] function[72,80] )[80,81] /[82,83] num[84,85] ;[85,86] name[87,88] =[89,90] name[91,94] ?.[94,96] class[96,101] /[102,103] num[104,105] /[106,107] num[108,109] ;[109,110] name[111,112] =[113,114] name[115,118] ?.[118,120] function[120,128] /[129,130] num[131,132] /[133,134] num[135,136] ;[136,137] name[138,139] =[140,141] [[142,143] name[143,146] ?.[146,148] class[148,153] ][153,154] /[155,156] num[157,158] ;[158,159] name[160,161] =[162,163] {[164,165] name[166,167] :[167,168] name[169,172] ?.[172,174] function[174,182] }[183,184] /[185,186] num[187,188] ;[188,189] name[190,191] =[192,193] ([194,195] name[195,198] .[198,199] class[199,204] )[204,205] /[206,207] num[208,209] ;[209,210] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="var"
    declarations[0]: VariableDeclarator[4,35]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,35]
        properties[0]: Property[12,20] kind="init"
          key: Identifier[12,17] name="class"
          value: Literal[19,20] value=4 raw="4"
        properties[1]: Property[22,33] kind="init"
          key: Identifier[22,30] name="function"
          value: Literal[32,33] value=6 raw="6"
    declarations[1]: VariableDeclarator[37,38]
      id: Identifier[37,38] name="x"
  body[1]: ExpressionStatement[40,61]
    expression: AssignmentExpression[40,60] operator="="
      left: Identifier[40,41] name="x"
      right: BinaryExpression[44,60] operator="/"
        left: ChainExpression[45,55]
          expression: MemberExpression[45,55] optional
            object: Identifier[45,48] name="obj"
            property: Identifier[50,55] name="class"
        right: Literal[59,60] value=2 raw="2"
  body[2]: ExpressionStatement[62,86]
    expression: AssignmentExpression[62,85] operator="="
      left: Identifier[62,63] name="x"
      right: BinaryExpression[66,85] operator="/"
        left: ChainExpression[67,80]
          expression: MemberExpression[67,80] optional
            object: Identifier[67,70] name="obj"
            property: Identifier[72,80] name="function"
        right: Literal[84,85] value=2 raw="2"
  body[3]: ExpressionStatement[87,110]
    expression: AssignmentExpression[87,109] operator="="
      left: Identifier[87,88] name="x"
      right: BinaryExpression[91,109] operator="/"
        left: BinaryExpression[91,105] operator="/"
          left: ChainExpression[91,101]
            expression: MemberExpression[91,101] optional
              object: Identifier[91,94] name="obj"
              property: Identifier[96,101] name="class"
          right: Literal[104,105] value=2 raw="2"
        right: Literal[108,109] value=1 raw="1"
  body[4]: ExpressionStatement[111,137]
    expression: AssignmentExpression[111,136] operator="="
      left: Identifier[111,112] name="x"
      right: BinaryExpression[115,136] operator="/"
        left: BinaryExpression[115,132] operator="/"
          left: ChainExpression[115,128]
            expression: MemberExpression[115,128] optional
              object: Identifier[115,118] name="obj"
              property: Identifier[120,128] name="function"
          right: Literal[131,132] value=2 raw="2"
        right: Literal[135,136] value=1 raw="1"
  body[5]: ExpressionStatement[138,159]
    expression: AssignmentExpression[138,158] operator="="
      left: Identifier[138,139] name="x"
      right: BinaryExpression[142,158] operator="/"
        left: ArrayExpression[142,154]
          elements: ChainExpression[143,153]
            expression: MemberExpression[143,153] optional
              object: Identifier[143,146] name="obj"
              property: Identifier[148,153] name="class"
        right: Literal[157,158] value=2 raw="2"
  body[6]: ExpressionStatement[160,189]
    expression: AssignmentExpression[160,188] operator="="
      left: Identifier[160,161] name="x"
      right: BinaryExpression[164,188] operator="/"
        left: ObjectExpression[164,184]
          properties: Property[166,182] kind="init"
            key: Identifier[166,167] name="a"
            value: ChainExpression[169,182]
              expression: MemberExpression[169,182] optional
                object: Identifier[169,172] name="obj"
                property: Identifier[174,182] name="function"
        right: Literal[187,188] value=2 raw="2"
  body[7]: ExpressionStatement[190,210]
    expression: AssignmentExpression[190,209] operator="="
      left: Identifier[190,191] name="x"
      right: BinaryExpression[194,209] operator="/"
        left: MemberExpression[195,204]
          object: Identifier[195,198] name="obj"
          property: Identifier[199,204] name="class"
        right: Literal[208,209] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var obj = { class: 4, function: 6 }, x;
x = obj?.class / 2;
x = obj?.function / 2;
x = obj?.class / 2 / 1;
x = obj?.function / 2 / 1;
x = [obj?.class] / 2;
x = { a: obj?.function } / 2;
x = obj.class / 2;
```

## prints {"mode":"minify"}: code

```
var obj={class:4,function:6},x;x=obj?.class/2;x=obj?.function/2;x=obj?.class/2/1;x=obj?.function/2/1;x=[obj?.class]/2;x={a:obj?.function}/2;x=obj.class/2;
```

## prints {"mode":"copy"}: code

```
var obj = { class: 4, function: 6 }, x;
x = (obj?.class) / 2;
x = (obj?.function) / 2;
x = obj?.class / 2 / 1;
x = obj?.function / 2 / 1;
x = [obj?.class] / 2;
x = { a: obj?.function } / 2;
x = (obj.class) / 2;

```
