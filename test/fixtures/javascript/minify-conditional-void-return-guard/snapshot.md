## tokenizes: tokens

```
function[9,17] name[18,19] ([19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] ,[27,28] name[29,30] )[30,31] {[32,33] if[46,48] ([49,50] name[50,51] )[51,52] return[53,59] ;[59,60] if[73,75] ([76,77] name[77,78] )[78,79] {[80,81] if[98,100] ([101,102] name[102,103] )[103,104] return[105,111] ;[111,112] }[125,126] else[127,131] if[132,134] ([135,136] name[136,137] )[137,138] return[139,145] ;[145,146] if[159,161] ([162,163] name[163,164] ==/!=/===/!==[165,167] name[168,169] )[169,170] return[171,177] true[178,182] ;[182,183] if[197,199] ([200,201] name[201,202] )[202,203] name[204,205] ([205,206] )[206,207] ;[207,208] if[221,223] ([224,225] name[225,226] )[226,227] name[228,229] ([229,230] )[230,231] ;[231,232] return[245,251] true[252,256] ;[256,257] }[266,267] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body: FunctionDeclaration[9,267]
    id: Identifier[18,19] name="f"
    params[0]: Identifier[20,21] name="w"
    params[1]: Identifier[23,24] name="x"
    params[2]: Identifier[26,27] name="y"
    params[3]: Identifier[29,30] name="z"
    body: BlockStatement[32,267]
      body[0]: IfStatement[46,60]
        test: Identifier[50,51] name="x"
        consequent: ReturnStatement[53,60]
      body[1]: IfStatement[73,146]
        test: Identifier[77,78] name="w"
        consequent: BlockStatement[80,126]
          body: IfStatement[98,112]
            test: Identifier[102,103] name="y"
            consequent: ReturnStatement[105,112]
        alternate: IfStatement[132,146]
          test: Identifier[136,137] name="z"
          consequent: ReturnStatement[139,146]
      body[2]: IfStatement[159,183]
        test: BinaryExpression[163,169] operator="=="
          left: Identifier[163,164] name="x"
          right: Identifier[168,169] name="y"
        consequent: ReturnStatement[171,183]
          argument: Literal[178,182] value=true raw="true"
      body[3]: IfStatement[197,208]
        test: Identifier[201,202] name="x"
        consequent: ExpressionStatement[204,208]
          expression: CallExpression[204,207]
            callee: Identifier[204,205] name="w"
      body[4]: IfStatement[221,232]
        test: Identifier[225,226] name="y"
        consequent: ExpressionStatement[228,232]
          expression: CallExpression[228,231]
            callee: Identifier[228,229] name="z"
      body[5]: ReturnStatement[245,257]
        argument: Literal[252,256] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(w, x, y, z) {
  if (x) return;
  if (w) {
    if (y) return;
  } else if (z) return;
  if (x == y) return true;

  if (x) w();
  if (y) z();
  return true;
}
```

## prints {"mode":"minify"}: code

```
function f(w,x,y,z){if(x)return;if(w){if(y)return}else if(z)return;if(x==y)return true;if(x)w();if(y)z();return true}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
function f(r,e,f,i){if(!e){if(r?f:i)return;return e==f||(e&&r(),f&&i()),!0}}
```

## prints {"mode":"copy"}: code

```

        function f(w, x, y, z) {
            if (x) return;
            if (w) {
                if (y) return;
            } else if (z) return;
            if (x == y) return true;

            if (x) w();
            if (y) z();
            return true;
        }
    
```
