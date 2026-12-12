## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] name[21,24] name[25,26] ,[26,27] name[27,28] =[28,29] function[29,37] ([37,38] name[38,39] )[39,40] {[40,41] name[41,42] =[42,43] name[43,44] ;[44,45] name[45,46] ([46,47] name[47,48] )[48,49] }[49,50] ;[50,51] name[51,52] .[52,53] name[53,60] ([60,61] name[61,62] =>[62,64] {[64,65] name[65,66] =[66,67] name[67,68] }[68,69] )[69,70] ;[70,71] name[71,72] .[72,73] name[73,80] ([80,81] name[81,82] )[82,83] }[83,84] export[84,90] function[91,99] name[100,101] ([101,102] name[102,103] )[103,104] {[104,105] const[105,110] name[111,112] =[112,113] ([113,114] )[114,115] =>[115,117] {[117,118] name[118,119] =[119,120] name[120,121] }[121,122] ;[122,123] name[123,124] ([124,125] )[125,126] ;[126,127] name[127,130] name[131,132] ;[132,133] name[133,134] ([134,135] )[135,136] }[136,137] export[137,143] function[144,152] name[153,154] ([154,155] name[155,156] )[156,157] {[157,158] function[158,166] name[167,168] ([168,169] )[169,170] {[170,171] name[171,172] =[172,173] name[173,174] }[174,175] name[175,178] name[179,180] ;[180,181] name[181,182] ([182,183] )[183,184] }[184,185] export[185,191] function[192,200] name[201,202] ([202,203] name[203,204] )[204,205] {[205,206] name[206,209] name[210,211] ;[211,212] name[212,213] .[213,214] name[214,221] ([221,222] name[222,223] =>[223,225] {[225,226] name[226,227] =[227,228] name[228,229] }[229,230] )[230,231] ;[231,232] return[232,238] ([238,239] )[239,240] =>[240,242] name[242,243] }[243,244] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: ExportNamedDeclaration[0,84]
    declaration: FunctionDeclaration[7,84]
      id: Identifier[16,17] name="a"
      params: Identifier[18,19] name="v"
      body: BlockStatement[20,84]
        body[0]: VariableDeclaration[21,51] kind="let"
          declarations[0]: VariableDeclarator[25,26]
            id: Identifier[25,26] name="s"
          declarations[1]: VariableDeclarator[27,50]
            id: Identifier[27,28] name="k"
            init: FunctionExpression[29,50]
              params: Identifier[38,39] name="x"
              body: BlockStatement[40,50]
                body[0]: ExpressionStatement[41,45]
                  expression: AssignmentExpression[41,44] operator="="
                    left: Identifier[41,42] name="s"
                    right: Identifier[43,44] name="x"
                body[1]: ExpressionStatement[45,49]
                  expression: CallExpression[45,49]
                    callee: Identifier[45,46] name="g"
                    arguments: Identifier[47,48] name="x"
        body[1]: ExpressionStatement[51,71]
          expression: CallExpression[51,70]
            callee: MemberExpression[51,60]
              object: Identifier[51,52] name="v"
              property: Identifier[53,60] name="forEach"
            arguments: ArrowFunctionExpression[61,69]
              params: Identifier[61,62] name="x"
              body: BlockStatement[64,69]
                body: ExpressionStatement[65,68]
                  expression: AssignmentExpression[65,68] operator="="
                    left: Identifier[65,66] name="s"
                    right: Identifier[67,68] name="x"
        body[2]: ExpressionStatement[71,83]
          expression: CallExpression[71,83]
            callee: MemberExpression[71,80]
              object: Identifier[71,72] name="v"
              property: Identifier[73,80] name="forEach"
            arguments: Identifier[81,82] name="k"
  body[1]: ExportNamedDeclaration[84,137]
    declaration: FunctionDeclaration[91,137]
      id: Identifier[100,101] name="b"
      params: Identifier[102,103] name="r"
      body: BlockStatement[104,137]
        body[0]: VariableDeclaration[105,123] kind="const"
          declarations: VariableDeclarator[111,122]
            id: Identifier[111,112] name="w"
            init: ArrowFunctionExpression[113,122]
              body: BlockStatement[117,122]
                body: ExpressionStatement[118,121]
                  expression: AssignmentExpression[118,121] operator="="
                    left: Identifier[118,119] name="p"
                    right: Identifier[120,121] name="r"
        body[1]: ExpressionStatement[123,127]
          expression: CallExpression[123,126]
            callee: Identifier[123,124] name="w"
        body[2]: VariableDeclaration[127,133] kind="let"
          declarations: VariableDeclarator[131,132]
            id: Identifier[131,132] name="p"
        body[3]: ExpressionStatement[133,136]
          expression: CallExpression[133,136]
            callee: Identifier[133,134] name="w"
  body[2]: ExportNamedDeclaration[137,185]
    declaration: FunctionDeclaration[144,185]
      id: Identifier[153,154] name="c"
      params: Identifier[155,156] name="r"
      body: BlockStatement[157,185]
        body[0]: FunctionDeclaration[158,175]
          id: Identifier[167,168] name="w"
          body: BlockStatement[170,175]
            body: ExpressionStatement[171,174]
              expression: AssignmentExpression[171,174] operator="="
                left: Identifier[171,172] name="p"
                right: Identifier[173,174] name="r"
        body[1]: VariableDeclaration[175,181] kind="let"
          declarations: VariableDeclarator[179,180]
            id: Identifier[179,180] name="p"
        body[2]: ExpressionStatement[181,184]
          expression: CallExpression[181,184]
            callee: Identifier[181,182] name="w"
  body[3]: ExportNamedDeclaration[185,244]
    declaration: FunctionDeclaration[192,244]
      id: Identifier[201,202] name="d"
      params: Identifier[203,204] name="v"
      body: BlockStatement[205,244]
        body[0]: VariableDeclaration[206,212] kind="let"
          declarations: VariableDeclarator[210,211]
            id: Identifier[210,211] name="s"
        body[1]: ExpressionStatement[212,232]
          expression: CallExpression[212,231]
            callee: MemberExpression[212,221]
              object: Identifier[212,213] name="v"
              property: Identifier[214,221] name="forEach"
            arguments: ArrowFunctionExpression[222,230]
              params: Identifier[222,223] name="x"
              body: BlockStatement[225,230]
                body: ExpressionStatement[226,229]
                  expression: AssignmentExpression[226,229] operator="="
                    left: Identifier[226,227] name="s"
                    right: Identifier[228,229] name="x"
        body[2]: ReturnStatement[232,243]
          argument: ArrowFunctionExpression[238,243] expression
            body: Identifier[242,243] name="s"
```

## prints {"mode":"beautify"}: code

```
export function a(v) {
  let s,
  k =
    function(x) {
      s = x;
      g(x);
    };
  v.forEach(
    x => {
      s = x;
    }
  );
  v.forEach(k);
}
export function b(r) {
  const w =
    () => {
      p = r;
    };
  w();
  let p;
  w();
}
export function c(r) {
  function w() {
    p = r;
  }
  let p;
  w();
}
export function d(v) {
  let s;
  v.forEach(
    x => {
      s = x;
    }
  );
  return () => s;
}
```

## prints {"mode":"minify"}: code

```
export function a(v){let s,k=function(x){s=x;g(x)};v.forEach(x=>{s=x});v.forEach(k)}export function b(r){const w=()=>{p=r};w();let p;w()}export function c(r){function w(){p=r}let p;w()}export function d(v){let s;v.forEach(x=>{s=x});return()=>s}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function a(t){t.forEach(t=>{}),t.forEach(function(t){g(t)})}export function b(t){let n=()=>{o=t};n();let o;n()}export function c(t){let n;n=t}export function d(t){let n;t.forEach(t=>{n=t});return()=>n}
```

## prints {"mode":"copy"}: code

```
export function a(v){let s,k=function(x){s=x;g(x)};v.forEach(x=>{s=x});v.forEach(k)}export function b(r){const w=()=>{p=r};w();let p;w()}export function c(r){function w(){p=r}let p;w()}export function d(v){let s;v.forEach(x=>{s=x});return()=>s}
```
