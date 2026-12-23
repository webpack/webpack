## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] name[26,29] ([29,30] )[30,31] {[32,33] return[34,40] name[41,42] ;[42,43] }[44,45] }[54,55] class[64,69] name[70,74] {[75,76] name[89,92] ([92,93] )[93,94] {[95,96] return[97,103] name[104,105] ;[105,106] }[107,108] }[117,118] class[127,132] name[133,139] {[140,141] name[154,157] ([157,158] )[158,159] {[160,161] return[162,168] name[169,170] ;[170,171] }[172,173] }[182,183] function[192,200] name[201,202] ([202,203] )[203,204] {[205,206] return[207,213] name[214,215] ;[215,216] }[217,218] const[227,232] name[233,234] =[235,236] ([237,238] )[238,239] =>[240,242] name[243,244] ;[244,245] const[254,259] name[260,261] =[262,263] ([264,265] )[265,266] =>[267,269] name[270,271] ;[271,272] name[281,284] name[285,286] =[287,288] num[289,290] ,[290,291] name[292,293] =[294,295] num[296,297] ,[297,298] name[299,300] =[301,302] num[303,304] ;[304,305] name[314,321] .[321,322] name[322,325] ([325,326] name[326,327] ,[327,328] name[329,330] ,[330,331] name[332,333] ,[333,334] name[335,336] *[337,338] name[339,340] ,[340,341] name[342,343] *[344,345] name[346,347] ,[347,348] name[349,350] *[351,352] name[353,354] ,[354,355] name[356,357] ([357,358] )[358,359] ,[359,360] name[361,362] ([362,363] )[363,364] ,[364,365] name[366,367] ([367,368] )[368,369] ,[369,370] ([383,384] new[384,387] name[388,393] )[393,394] .[394,395] name[395,398] ([398,399] )[399,400] ,[400,401] ([402,403] new[403,406] name[407,411] )[411,412] .[412,413] name[413,416] ([416,417] )[417,418] ,[418,419] ([420,421] new[421,424] name[425,431] )[431,432] .[432,433] name[433,436] ([436,437] )[437,438] )[438,439] ;[439,440] end=441
```

## parses: tree

```
Program[0,441] sourceType="module"
  body[0]: ClassDeclaration[0,55]
    id: Identifier[6,11] name="Alpha"
    body: ClassBody[12,55]
      body: MethodDefinition[26,45] kind="method"
        key: Identifier[26,29] name="num"
        value: FunctionExpression[29,45]
          body: BlockStatement[32,45]
            body: ReturnStatement[34,43]
              argument: Identifier[41,42] name="x"
  body[1]: ClassDeclaration[64,118]
    id: Identifier[70,74] name="Beta"
    body: ClassBody[75,118]
      body: MethodDefinition[89,108] kind="method"
        key: Identifier[89,92] name="num"
        value: FunctionExpression[92,108]
          body: BlockStatement[95,108]
            body: ReturnStatement[97,106]
              argument: Identifier[104,105] name="y"
  body[2]: ClassDeclaration[127,183]
    id: Identifier[133,139] name="Carrot"
    body: ClassBody[140,183]
      body: MethodDefinition[154,173] kind="method"
        key: Identifier[154,157] name="num"
        value: FunctionExpression[157,173]
          body: BlockStatement[160,173]
            body: ReturnStatement[162,171]
              argument: Identifier[169,170] name="z"
  body[3]: FunctionDeclaration[192,218]
    id: Identifier[201,202] name="f"
    body: BlockStatement[205,218]
      body: ReturnStatement[207,216]
        argument: Identifier[214,215] name="x"
  body[4]: VariableDeclaration[227,245] kind="const"
    declarations: VariableDeclarator[233,244]
      id: Identifier[233,234] name="g"
      init: ArrowFunctionExpression[237,244] expression
        body: Identifier[243,244] name="y"
  body[5]: VariableDeclaration[254,272] kind="const"
    declarations: VariableDeclarator[260,271]
      id: Identifier[260,261] name="h"
      init: ArrowFunctionExpression[264,271] expression
        body: Identifier[270,271] name="z"
  body[6]: VariableDeclaration[281,305] kind="let"
    declarations[0]: VariableDeclarator[285,290]
      id: Identifier[285,286] name="x"
      init: Literal[289,290] value=2 raw="2"
    declarations[1]: VariableDeclarator[292,297]
      id: Identifier[292,293] name="y"
      init: Literal[296,297] value=3 raw="3"
    declarations[2]: VariableDeclarator[299,304]
      id: Identifier[299,300] name="z"
      init: Literal[303,304] value=4 raw="4"
  body[7]: ExpressionStatement[314,440]
    expression: CallExpression[314,439]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments[0]: Identifier[326,327] name="x"
      arguments[1]: Identifier[329,330] name="y"
      arguments[2]: Identifier[332,333] name="z"
      arguments[3]: BinaryExpression[335,340] operator="*"
        left: Identifier[335,336] name="x"
        right: Identifier[339,340] name="y"
      arguments[4]: BinaryExpression[342,347] operator="*"
        left: Identifier[342,343] name="x"
        right: Identifier[346,347] name="z"
      arguments[5]: BinaryExpression[349,354] operator="*"
        left: Identifier[349,350] name="y"
        right: Identifier[353,354] name="z"
      arguments[6]: CallExpression[356,359]
        callee: Identifier[356,357] name="f"
      arguments[7]: CallExpression[361,364]
        callee: Identifier[361,362] name="g"
      arguments[8]: CallExpression[366,369]
        callee: Identifier[366,367] name="h"
      arguments[9]: CallExpression[383,400]
        callee: MemberExpression[383,398]
          object: NewExpression[384,393]
            callee: Identifier[388,393] name="Alpha"
          property: Identifier[395,398] name="num"
      arguments[10]: CallExpression[402,418]
        callee: MemberExpression[402,416]
          object: NewExpression[403,411]
            callee: Identifier[407,411] name="Beta"
          property: Identifier[413,416] name="num"
      arguments[11]: CallExpression[420,438]
        callee: MemberExpression[420,436]
          object: NewExpression[421,431]
            callee: Identifier[425,431] name="Carrot"
          property: Identifier[433,436] name="num"
```

## prints {"mode":"beautify"}: code

```
class Alpha {
  num() {
    return x;
  }
}
class Beta {
  num() {
    return y;
  }
}
class Carrot {
  num() {
    return z;
  }
}
function f() {
  return x;
}
const g = () => y;
const h = () => z;
let x = 2, y = 3, z = 4;
console.log(
  x,
  y,
  z,
  x * y,
  x * z,
  y * z,
  f(),
  g(),
  h(),
  (new Alpha()).num(),
  (new Beta()).num(),
  (new Carrot()).num()
);
```

## prints {"mode":"minify"}: code

```
class Alpha{num(){return x}}class Beta{num(){return y}}class Carrot{num(){return z}}function f(){return x}const g=()=>y;const h=()=>z;let x=2,y=3,z=4;console.log(x,y,z,x*y,x*z,y*z,f(),g(),h(),(new Alpha).num(),(new Beta).num(),(new Carrot).num());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
class Alpha{num(){return x}}class Beta{num(){return y}}class Carrot{num(){return z}}function f(){return x}const g=()=>y,h=()=>z;let x=2,y=3,z=4;console.log(x,y,z,x*y,x*z,y*z,f(),y,z,(new Alpha).num(),(new Beta).num(),(new Carrot).num());
```

## prints {"mode":"copy"}: code

```
class Alpha {
            num() { return x; }
        }
        class Beta {
            num() { return y; }
        }
        class Carrot {
            num() { return z; }
        }
        function f() { return x; }
        const g = () => y;
        const h = () => z;
        let x = 2, y = 3, z = 4;
        console.log(x, y, z, x * y, x * z, y * z, f(), g(), h(),
            (new Alpha).num(), (new Beta).num(), (new Carrot).num());

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
class Alpha{num(){return x}}class Beta{num(){return y}}class Carrot{num(){return z}}function f(){return x}const g=()=>y,h=()=>z;let x=2,y=3,z=4;console.log(x,y,z,x*y,x*z,y*z,f(),y,z,(new Alpha).num(),(new Beta).num(),(new Carrot).num());
```
