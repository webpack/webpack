## blanks: code

```
// `async` and `declare` are names here, asserted as any other.
(async            );
async            ;
async     ;
run(async            , async     );
const arrow = async satisfies => satisfies;
const another = async as => as;
declare     ;
(declare     );
declare            ;
declare     , run();

```

## writes TypeScript's nodes: tree

```
Program[0,300] sourceType="module"
  body[0]: ExpressionStatement[64,84]
    expression: TSSatisfiesExpression[65,82]
      expression: Identifier[65,70] name="async"
      typeAnnotation: TSTypeReference[81,82]
        typeName: Identifier[81,82] name="T"
  body[1]: ExpressionStatement[85,103]
    expression: TSSatisfiesExpression[85,102]
      expression: Identifier[85,90] name="async"
      typeAnnotation: TSTypeReference[101,102]
        typeName: Identifier[101,102] name="T"
  body[2]: ExpressionStatement[104,115]
    expression: TSAsExpression[104,114]
      expression: Identifier[104,109] name="async"
      typeAnnotation: TSTypeReference[113,114]
        typeName: Identifier[113,114] name="T"
  body[3]: ExpressionStatement[116,151]
    expression: CallExpression[116,150]
      callee: Identifier[116,119] name="run"
      arguments[0]: TSSatisfiesExpression[120,137]
        expression: Identifier[120,125] name="async"
        typeAnnotation: TSTypeReference[136,137]
          typeName: Identifier[136,137] name="T"
      arguments[1]: TSAsExpression[139,149]
        expression: Identifier[139,144] name="async"
        typeAnnotation: TSTypeReference[148,149]
          typeName: Identifier[148,149] name="T"
  body[4]: VariableDeclaration[152,195] kind="const"
    declarations: VariableDeclarator[158,194]
      id: Identifier[158,163] name="arrow"
      init: ArrowFunctionExpression[166,194] expression async
        params: Identifier[172,181] name="satisfies"
        body: Identifier[185,194] name="satisfies"
  body[5]: VariableDeclaration[196,227] kind="const"
    declarations: VariableDeclarator[202,226]
      id: Identifier[202,209] name="another"
      init: ArrowFunctionExpression[212,226] expression async
        params: Identifier[218,220] name="as"
        body: Identifier[224,226] name="as"
  body[6]: ExpressionStatement[228,241]
    expression: TSAsExpression[228,240]
      expression: Identifier[228,235] name="declare"
      typeAnnotation: TSTypeReference[239,240]
        typeName: Identifier[239,240] name="T"
  body[7]: ExpressionStatement[242,257]
    expression: TSAsExpression[243,255]
      expression: Identifier[243,250] name="declare"
      typeAnnotation: TSTypeReference[254,255]
        typeName: Identifier[254,255] name="T"
  body[8]: ExpressionStatement[258,278]
    expression: TSSatisfiesExpression[258,277]
      expression: Identifier[258,265] name="declare"
      typeAnnotation: TSTypeReference[276,277]
        typeName: Identifier[276,277] name="T"
  body[9]: ExpressionStatement[279,299]
    expression: SequenceExpression[279,298]
      expressions[0]: TSAsExpression[279,291]
        expression: Identifier[279,286] name="declare"
        typeAnnotation: TSTypeReference[290,291]
          typeName: Identifier[290,291] name="T"
      expressions[1]: CallExpression[293,298]
        callee: Identifier[293,296] name="run"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
async satisfies T;
async satisfies T;
async as T;
run(async satisfies T, async as T);
const arrow = async (satisfies) => satisfies;
const another = async (as) => as;
declare as T;
declare as T;
declare satisfies T;
declare as T, run();
```

## prints {"typescript":true,"mode":"minify"}: code

```
async satisfies T;async satisfies T;async as T;run(async satisfies T,async as T);const arrow=async satisfies=>satisfies;const another=async as=>as;declare as T;declare as T;declare satisfies T;declare as T,run();
```

## tokenizes: tokens

```
comment[0,63|2,63|0,2]// ([64,65] name[65,70] )[82,83] ;[83,84] name[85,90] ;[102,103] name[104,109] ;[114,115] name[116,119] ([119,120] name[120,125] ,[137,138] name[139,144] )[149,150] ;[150,151] const[152,157] name[158,163] =[164,165] name[166,171] name[172,181] =>[182,184] name[185,194] ;[194,195] const[196,201] name[202,209] =[210,211] name[212,217] name[218,220] =>[221,223] name[224,226] ;[226,227] name[228,235] ;[240,241] ([242,243] name[243,250] )[255,256] ;[256,257] name[258,265] ;[277,278] name[279,286] ,[291,292] name[293,296] ([296,297] )[297,298] ;[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: ExpressionStatement[64,84]
    expression: Identifier[65,70] name="async"
  body[1]: ExpressionStatement[85,103]
    expression: Identifier[85,90] name="async"
  body[2]: ExpressionStatement[104,115]
    expression: Identifier[104,109] name="async"
  body[3]: ExpressionStatement[116,151]
    expression: CallExpression[116,150]
      callee: Identifier[116,119] name="run"
      arguments[0]: Identifier[120,125] name="async"
      arguments[1]: Identifier[139,144] name="async"
  body[4]: VariableDeclaration[152,195] kind="const"
    declarations: VariableDeclarator[158,194]
      id: Identifier[158,163] name="arrow"
      init: ArrowFunctionExpression[166,194] expression async
        params: Identifier[172,181] name="satisfies"
        body: Identifier[185,194] name="satisfies"
  body[5]: VariableDeclaration[196,227] kind="const"
    declarations: VariableDeclarator[202,226]
      id: Identifier[202,209] name="another"
      init: ArrowFunctionExpression[212,226] expression async
        params: Identifier[218,220] name="as"
        body: Identifier[224,226] name="as"
  body[6]: ExpressionStatement[228,241]
    expression: Identifier[228,235] name="declare"
  body[7]: ExpressionStatement[242,257]
    expression: Identifier[243,250] name="declare"
  body[8]: ExpressionStatement[258,278]
    expression: Identifier[258,265] name="declare"
  body[9]: ExpressionStatement[279,299]
    expression: SequenceExpression[279,298]
      expressions[0]: Identifier[279,286] name="declare"
      expressions[1]: CallExpression[293,298]
        callee: Identifier[293,296] name="run"
```

## prints {"mode":"beautify"}: code

```
async;
async;
async;
run(async, async);
const arrow = async (satisfies) => satisfies;
const another = async (as) => as;
declare;
declare;
declare;
declare, run();
```

## prints {"mode":"minify"}: code

```
async;async;async;run(async,async);const arrow=async satisfies=>satisfies;const another=async as=>as;declare;declare;declare;declare,run();
```

## prints {"mode":"copy"}: code

```
// `async` and `declare` are names here, asserted as any other.
(async            );
async            ;
async     ;
run(async            , async     );
const arrow = async satisfies => satisfies;
const another = async as => as;
declare     ;
(declare     );
declare            ;
declare     , run();

```
