## blanks: errors

```
error[536,537]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,601] sourceType="module"
  body[0]: VariableDeclaration[64,144] kind="const"
    declarations[0]: VariableDeclarator[70,82]
      id: Identifier[70,78] name="accessor"
      init: Literal[81,82] value=1 raw="1"
    declarations[1]: VariableDeclarator[84,95]
      id: Identifier[84,91] name="declare"
      init: Literal[94,95] value=1 raw="1"
    declarations[2]: VariableDeclarator[97,107]
      id: Identifier[97,103] name="module"
      init: Literal[106,107] value=1 raw="1"
    declarations[3]: VariableDeclarator[109,122]
      id: Identifier[109,118] name="namespace"
      init: Literal[121,122] value=1 raw="1"
    declarations[4]: VariableDeclarator[124,132]
      id: Identifier[124,128] name="type"
      init: Literal[131,132] value=1 raw="1"
    declarations[5]: VariableDeclarator[134,143]
      id: Identifier[134,139] name="using"
      init: Literal[142,143] value=1 raw="1"
  body[1]: ExpressionStatement[145,163]
    expression: TSAsExpression[146,161]
      expression: Identifier[146,154] name="accessor"
      typeAnnotation: TSAnyKeyword[158,161]
  body[2]: ExpressionStatement[164,181]
    expression: TSAsExpression[165,179]
      expression: Identifier[165,172] name="declare"
      typeAnnotation: TSAnyKeyword[176,179]
  body[3]: ExpressionStatement[182,198]
    expression: TSAsExpression[183,196]
      expression: Identifier[183,189] name="module"
      typeAnnotation: TSAnyKeyword[193,196]
  body[4]: ExpressionStatement[199,218]
    expression: TSAsExpression[200,216]
      expression: Identifier[200,209] name="namespace"
      typeAnnotation: TSAnyKeyword[213,216]
  body[5]: ExpressionStatement[219,245]
    expression: SequenceExpression[219,244]
      expressions[0]: TSAsExpression[220,236]
        expression: Identifier[220,229] name="namespace"
        typeAnnotation: TSAnyKeyword[233,236]
      expressions[1]: CallExpression[239,244]
        callee: Identifier[239,242] name="run"
  body[6]: ExpressionStatement[246,260]
    expression: TSAsExpression[247,258]
      expression: Identifier[247,251] name="type"
      typeAnnotation: TSAnyKeyword[255,258]
  body[7]: ExpressionStatement[261,280]
    expression: TSAsExpression[261,279]
      expression: TSAsExpression[262,273]
        expression: Identifier[262,266] name="type"
        typeAnnotation: TSAnyKeyword[270,273]
      typeAnnotation: TSTypeReference[278,279]
        typeName: Identifier[278,279] name="T"
  body[8]: ExpressionStatement[281,297]
    expression: MemberExpression[281,296]
      object: TSAsExpression[282,293]
        expression: Identifier[282,286] name="type"
        typeAnnotation: TSAnyKeyword[290,293]
      property: Identifier[295,296] name="x"
  body[9]: ExpressionStatement[298,317]
    expression: TSSatisfiesExpression[299,315]
      expression: Identifier[299,303] name="type"
      typeAnnotation: TSTypeReference[314,315]
        typeName: Identifier[314,315] name="T"
  body[10]: ExpressionStatement[318,333]
    expression: TSAsExpression[319,331]
      expression: Identifier[319,324] name="using"
      typeAnnotation: TSAnyKeyword[328,331]
  body[11]: ForStatement[334,365]
    init: TSAsExpression[340,352]
      expression: Identifier[340,345] name="using"
      typeAnnotation: TSAnyKeyword[349,352]
    body: BreakStatement[359,365]
  body[12]: ForStatement[366,404]
    init: SequenceExpression[371,392]
      expressions[0]: TSAsExpression[372,384]
        expression: Identifier[372,377] name="using"
        typeAnnotation: TSAnyKeyword[381,384]
      expressions[1]: CallExpression[387,392]
        callee: Identifier[387,390] name="run"
    body: BreakStatement[398,404]
  body[13]: ExpressionStatement[405,426]
    expression: SequenceExpression[405,425]
      expressions[0]: CallExpression[405,410]
        callee: Identifier[405,408] name="run"
      expressions[1]: TSAsExpression[413,424]
        expression: Identifier[413,417] name="type"
        typeAnnotation: TSAnyKeyword[421,424]
  body[14]: VariableDeclaration[427,449] kind="let"
    declarations: VariableDeclarator[431,448]
      id: Identifier[431,432] name="a"
      init: TSAsExpression[436,447]
        expression: Identifier[436,440] name="type"
        typeAnnotation: TSAnyKeyword[444,447]
  body[15]: ExpressionStatement[450,467]
    expression: CallExpression[450,466]
      callee: Identifier[450,453] name="run"
      arguments: TSAsExpression[454,465]
        expression: Identifier[454,458] name="type"
        typeAnnotation: TSAnyKeyword[462,465]
  body[16]: ExpressionStatement[468,481]
    expression: TSAsExpression[468,480]
      expression: Identifier[468,473] name="other"
      typeAnnotation: TSAnyKeyword[477,480]
  body[17]: ExpressionStatement[515,530]
    expression: MemberExpression[515,529]
      object: TSNonNullExpression[515,521]
        expression: Literal[515,520] value=null raw="1e999"
      property: Identifier[522,529] name="missing"
  body[18]: ExpressionStatement[531,548]
    expression: BinaryExpression[531,547] operator="/"
      left: Literal[531,532] value=2 raw="2"
      right: TSTypeAssertion[536,546]
        typeAnnotation: TSAnyKeyword[537,540]
        expression: Literal[541,546] value=null raw="1e999"
  body[19]: ExpressionStatement[549,567]
    expression: BinaryExpression[549,566] operator="/"
      left: Literal[549,550] value=2 raw="2"
      right: TSTypeAssertion[554,565]
        typeAnnotation: TSAnyKeyword[555,558]
        expression: UnaryExpression[559,565] prefix operator="-"
          argument: Literal[560,565] value=null raw="1e999"
  body[20]: ExpressionStatement[568,587]
    expression: BinaryExpression[568,586] operator="/"
      left: Literal[568,569] value=2 raw="2"
      right: TSAsExpression[573,585]
        expression: Literal[573,578] value=null raw="1e999"
        typeAnnotation: TSAnyKeyword[582,585]
  body[21]: ExpressionStatement[588,600]
    expression: CallExpression[588,599]
      callee: Identifier[588,591] name="run"
      arguments: TSNonNullExpression[592,598]
        expression: Literal[592,597] value=null raw="1e999"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const accessor = 1, declare = 1, module = 1, namespace = 1, type = 1, using = 1;
(accessor as any);
(declare as any);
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
const accessor=1,declare=1,module=1,namespace=1,type=1,using=1;(accessor as any);(declare as any);(module as any);(namespace as any);(namespace as any),run();(type as any);(type as any)as T;(type as any).x;(type satisfies T);(using as any);for((using as any);;)break;for((using as any),run();;)break;run(),type as any;let a=type as any;run(type as any);other as any;(1/0)!.missing;2/<any>(1/0);2/<any>-(1/0);2/((1/0)as any);run((1/0)!);
```
