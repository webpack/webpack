## blanks: code

```
const foo = () => () => 1;
const a = [0];
async   () => {}
(foo)();
async   (x   )                => {}
[a];
let y = async   () => {}
`x`;
(async   () => {})();
async   (x   ) => x
[a];

```

## writes TypeScript's nodes: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,25] expression
        body: ArrowFunctionExpression[18,25] expression
          body: Literal[24,25] value=1 raw="1"
  body[1]: VariableDeclaration[27,41] kind="const"
    declarations: VariableDeclarator[33,40]
      id: Identifier[33,34] name="a"
      init: ArrayExpression[37,40]
        elements: Literal[38,39] value=0 raw="0"
  body[2]: ExpressionStatement[42,58]
    expression: ArrowFunctionExpression[42,58] async
      typeParameters: TSTypeParameterDeclaration[47,50]
        params: TSTypeParameter[48,49]
          name: Identifier[48,49] name="T"
      body: BlockStatement[56,58]
  body[3]: ExpressionStatement[59,67]
    expression: CallExpression[59,66]
      callee: Identifier[60,63] name="foo"
  body[4]: ExpressionStatement[68,103]
    expression: ArrowFunctionExpression[68,103] async
      typeParameters: TSTypeParameterDeclaration[73,76]
        params: TSTypeParameter[74,75]
          name: Identifier[74,75] name="T"
      params: Identifier[77,81] name="x"
        typeAnnotation: TSTypeAnnotation[78,81]
          typeAnnotation: TSTypeReference[80,81]
            typeName: Identifier[80,81] name="T"
      returnType: TSTypeAnnotation[82,97]
        typeAnnotation: TSTypeReference[84,97]
          typeName: Identifier[84,91] name="Promise"
          typeArguments: TSTypeParameterInstantiation[91,97]
            params: TSVoidKeyword[92,96]
      body: BlockStatement[101,103]
  body[5]: ExpressionStatement[104,108]
    expression: ArrayExpression[104,107]
      elements: Identifier[105,106] name="a"
  body[6]: VariableDeclaration[109,133] kind="let"
    declarations: VariableDeclarator[113,133]
      id: Identifier[113,114] name="y"
      init: ArrowFunctionExpression[117,133] async
        typeParameters: TSTypeParameterDeclaration[122,125]
          params: TSTypeParameter[123,124]
            name: Identifier[123,124] name="T"
        body: BlockStatement[131,133]
  body[7]: ExpressionStatement[134,138]
    expression: TemplateLiteral[134,137]
      quasis: TemplateElement[135,136] value={"raw":"x","cooked":"x"} tail
  body[8]: ExpressionStatement[139,160]
    expression: CallExpression[139,159]
      callee: ArrowFunctionExpression[140,156] async
        typeParameters: TSTypeParameterDeclaration[145,148]
          params: TSTypeParameter[146,147]
            name: Identifier[146,147] name="T"
        body: BlockStatement[154,156]
  body[9]: ExpressionStatement[161,185]
    expression: ArrowFunctionExpression[161,184] expression async
      typeParameters: TSTypeParameterDeclaration[166,169]
        params: TSTypeParameter[167,168]
          name: Identifier[167,168] name="T"
      params: Identifier[170,174] name="x"
        typeAnnotation: TSTypeAnnotation[171,174]
          typeAnnotation: TSTypeReference[173,174]
            typeName: Identifier[173,174] name="T"
      body: MemberExpression[179,184] computed
        object: Identifier[179,180] name="x"
        property: Identifier[182,183] name="a"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const foo = () => () => 1;
const a = [0];
async <T>() => {};
foo();
async <T>(x: T): Promise<void> => {};
[a];
let y = async <T>() => {};
`x`;
(async <T>() => {})();
async <T>(x: T) => x[a];
```

## prints {"typescript":true,"mode":"minify"}: code

```
const foo=()=>()=>1;const a=[0];async<T>()=>{};foo();async<T>(x:T):Promise<void>=>{};[a];let y=async<T>()=>{};`x`;(async<T>()=>{})();async<T>(x:T)=>x[a];
```

## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] )[13,14] =>[15,17] ([18,19] )[19,20] =>[21,23] num[24,25] ;[25,26] const[27,32] name[33,34] =[35,36] [[37,38] num[38,39] ][39,40] ;[40,41] name[42,47] ([50,51] )[51,52] =>[53,55] {[56,57] }[57,58] ([59,60] name[60,63] )[63,64] ([64,65] )[65,66] ;[66,67] name[68,73] ([76,77] name[77,78] )[81,82] =>[98,100] {[101,102] }[102,103] [[104,105] name[105,106] ][106,107] ;[107,108] name[109,112] name[113,114] =[115,116] name[117,122] ([125,126] )[126,127] =>[128,130] {[131,132] }[132,133] `[134,135] template[135,136] `[136,137] ;[137,138] ([139,140] name[140,145] ([148,149] )[149,150] =>[151,153] {[154,155] }[155,156] )[156,157] ([157,158] )[158,159] ;[159,160] name[161,166] ([169,170] name[170,171] )[174,175] =>[176,178] name[179,180] [[181,182] name[182,183] ][183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,25] expression
        body: ArrowFunctionExpression[18,25] expression
          body: Literal[24,25] value=1 raw="1"
  body[1]: VariableDeclaration[27,41] kind="const"
    declarations: VariableDeclarator[33,40]
      id: Identifier[33,34] name="a"
      init: ArrayExpression[37,40]
        elements: Literal[38,39] value=0 raw="0"
  body[2]: ExpressionStatement[42,58]
    expression: ArrowFunctionExpression[42,58] async
      body: BlockStatement[56,58]
  body[3]: ExpressionStatement[59,67]
    expression: CallExpression[59,66]
      callee: Identifier[60,63] name="foo"
  body[4]: ExpressionStatement[68,103]
    expression: ArrowFunctionExpression[68,103] async
      params: Identifier[77,78] name="x"
      body: BlockStatement[101,103]
  body[5]: ExpressionStatement[104,108]
    expression: ArrayExpression[104,107]
      elements: Identifier[105,106] name="a"
  body[6]: VariableDeclaration[109,133] kind="let"
    declarations: VariableDeclarator[113,133]
      id: Identifier[113,114] name="y"
      init: ArrowFunctionExpression[117,133] async
        body: BlockStatement[131,133]
  body[7]: ExpressionStatement[134,138]
    expression: TemplateLiteral[134,137]
      quasis: TemplateElement[135,136] value={"raw":"x","cooked":"x"} tail
  body[8]: ExpressionStatement[139,160]
    expression: CallExpression[139,159]
      callee: ArrowFunctionExpression[140,156] async
        body: BlockStatement[154,156]
  body[9]: ExpressionStatement[161,185]
    expression: ArrowFunctionExpression[161,184] expression async
      params: Identifier[170,171] name="x"
      body: MemberExpression[179,184] computed
        object: Identifier[179,180] name="x"
        property: Identifier[182,183] name="a"
```

## prints {"mode":"beautify"}: code

```
const foo = () => () => 1;
const a = [0];
async () => {};
foo();
async (x) => {};
[a];
let y = async () => {};
`x`;
(async () => {})();
async (x) => x[a];
```

## prints {"mode":"minify"}: code

```
const foo=()=>()=>1;const a=[0];async()=>{};foo();async x=>{};[a];let y=async()=>{};`x`;(async()=>{})();async x=>x[a];
```

## prints {"mode":"copy"}: code

```
const foo = () => () => 1;
const a = [0];
async   () => {}
(foo)();
async   (x   )                => {}
[a];
let y = async   () => {}
`x`;
(async   () => {})();
async   (x   ) => x
[a];

```
