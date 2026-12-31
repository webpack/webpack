## blanks: errors

```
error[505,506]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,570] sourceType="module"
  body[0]: VariableDeclaration[64,131] kind="const"
    declarations[0]: VariableDeclarator[70,82]
      id: Identifier[70,78] name="accessor"
      init: Literal[81,82] value=1 raw="1"
    declarations[1]: VariableDeclarator[84,94]
      id: Identifier[84,90] name="module"
      init: Literal[93,94] value=1 raw="1"
    declarations[2]: VariableDeclarator[96,109]
      id: Identifier[96,105] name="namespace"
      init: Literal[108,109] value=1 raw="1"
    declarations[3]: VariableDeclarator[111,119]
      id: Identifier[111,115] name="type"
      init: Literal[118,119] value=1 raw="1"
    declarations[4]: VariableDeclarator[121,130]
      id: Identifier[121,126] name="using"
      init: Literal[129,130] value=1 raw="1"
  body[1]: ExpressionStatement[132,150]
    expression: TSAsExpression[133,148]
      expression: Identifier[133,141] name="accessor"
      typeAnnotation: TSAnyKeyword[145,148]
  body[2]: ExpressionStatement[151,167]
    expression: TSAsExpression[152,165]
      expression: Identifier[152,158] name="module"
      typeAnnotation: TSAnyKeyword[162,165]
  body[3]: ExpressionStatement[168,187]
    expression: TSAsExpression[169,185]
      expression: Identifier[169,178] name="namespace"
      typeAnnotation: TSAnyKeyword[182,185]
  body[4]: ExpressionStatement[188,214]
    expression: SequenceExpression[188,213]
      expressions[0]: TSAsExpression[189,205]
        expression: Identifier[189,198] name="namespace"
        typeAnnotation: TSAnyKeyword[202,205]
      expressions[1]: CallExpression[208,213]
        callee: Identifier[208,211] name="run"
  body[5]: ExpressionStatement[215,229]
    expression: TSAsExpression[216,227]
      expression: Identifier[216,220] name="type"
      typeAnnotation: TSAnyKeyword[224,227]
  body[6]: ExpressionStatement[230,249]
    expression: TSAsExpression[230,248]
      expression: TSAsExpression[231,242]
        expression: Identifier[231,235] name="type"
        typeAnnotation: TSAnyKeyword[239,242]
      typeAnnotation: TSTypeReference[247,248]
        typeName: Identifier[247,248] name="T"
  body[7]: ExpressionStatement[250,266]
    expression: MemberExpression[250,265]
      object: TSAsExpression[251,262]
        expression: Identifier[251,255] name="type"
        typeAnnotation: TSAnyKeyword[259,262]
      property: Identifier[264,265] name="x"
  body[8]: ExpressionStatement[267,286]
    expression: TSSatisfiesExpression[268,284]
      expression: Identifier[268,272] name="type"
      typeAnnotation: TSTypeReference[283,284]
        typeName: Identifier[283,284] name="T"
  body[9]: ExpressionStatement[287,302]
    expression: TSAsExpression[288,300]
      expression: Identifier[288,293] name="using"
      typeAnnotation: TSAnyKeyword[297,300]
  body[10]: ForStatement[303,334]
    init: TSAsExpression[309,321]
      expression: Identifier[309,314] name="using"
      typeAnnotation: TSAnyKeyword[318,321]
    body: BreakStatement[328,334]
  body[11]: ForStatement[335,373]
    init: SequenceExpression[340,361]
      expressions[0]: TSAsExpression[341,353]
        expression: Identifier[341,346] name="using"
        typeAnnotation: TSAnyKeyword[350,353]
      expressions[1]: CallExpression[356,361]
        callee: Identifier[356,359] name="run"
    body: BreakStatement[367,373]
  body[12]: ExpressionStatement[374,395]
    expression: SequenceExpression[374,394]
      expressions[0]: CallExpression[374,379]
        callee: Identifier[374,377] name="run"
      expressions[1]: TSAsExpression[382,393]
        expression: Identifier[382,386] name="type"
        typeAnnotation: TSAnyKeyword[390,393]
  body[13]: VariableDeclaration[396,418] kind="let"
    declarations: VariableDeclarator[400,417]
      id: Identifier[400,401] name="a"
      init: TSAsExpression[405,416]
        expression: Identifier[405,409] name="type"
        typeAnnotation: TSAnyKeyword[413,416]
  body[14]: ExpressionStatement[419,436]
    expression: CallExpression[419,435]
      callee: Identifier[419,422] name="run"
      arguments: TSAsExpression[423,434]
        expression: Identifier[423,427] name="type"
        typeAnnotation: TSAnyKeyword[431,434]
  body[15]: ExpressionStatement[437,450]
    expression: TSAsExpression[437,449]
      expression: Identifier[437,442] name="other"
      typeAnnotation: TSAnyKeyword[446,449]
  body[16]: ExpressionStatement[484,499]
    expression: MemberExpression[484,498]
      object: TSNonNullExpression[484,490]
        expression: Literal[484,489] value=null raw="1e999"
      property: Identifier[491,498] name="missing"
  body[17]: ExpressionStatement[500,517]
    expression: BinaryExpression[500,516] operator="/"
      left: Literal[500,501] value=2 raw="2"
      right: TSTypeAssertion[505,515]
        typeAnnotation: TSAnyKeyword[506,509]
        expression: Literal[510,515] value=null raw="1e999"
  body[18]: ExpressionStatement[518,536]
    expression: BinaryExpression[518,535] operator="/"
      left: Literal[518,519] value=2 raw="2"
      right: TSTypeAssertion[523,534]
        typeAnnotation: TSAnyKeyword[524,527]
        expression: UnaryExpression[528,534] prefix operator="-"
          argument: Literal[529,534] value=null raw="1e999"
  body[19]: ExpressionStatement[537,556]
    expression: BinaryExpression[537,555] operator="/"
      left: Literal[537,538] value=2 raw="2"
      right: TSAsExpression[542,554]
        expression: Literal[542,547] value=null raw="1e999"
        typeAnnotation: TSAnyKeyword[551,554]
  body[20]: ExpressionStatement[557,569]
    expression: CallExpression[557,568]
      callee: Identifier[557,560] name="run"
      arguments: TSNonNullExpression[561,567]
        expression: Literal[561,566] value=null raw="1e999"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const accessor = 1, module = 1, namespace = 1, type = 1, using = 1;
(accessor as any);
(module as any);
(namespace as any);
(namespace as any), run();
(type as any);
(type as any) as T;
(type as any).x;
(type satisfies T);
(using as any);
for ((using as any); ;) break;
for ((using as any), run(); ;) break;
run(), type as any;
let a = type as any;
run(type as any);
other as any;
(1 / 0)!.missing;
2 / <any>(1 / 0);
2 / <any>-(1 / 0);
2 / ((1 / 0) as any);
run((1 / 0)!);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const accessor=1,module=1,namespace=1,type=1,using=1;(accessor as any);(module as any);(namespace as any);(namespace as any),run();(type as any);(type as any)as T;(type as any).x;(type satisfies T);(using as any);for((using as any);;)break;for((using as any),run();;)break;run(),type as any;let a=type as any;run(type as any);other as any;(1/0)!.missing;2/<any>(1/0);2/<any>-(1/0);2/((1/0)as any);run((1/0)!);
```
