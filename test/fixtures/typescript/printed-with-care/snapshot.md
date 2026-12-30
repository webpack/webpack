## blanks: errors

```
error[130,131]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,857] sourceType="module"
  body[0]: ExpressionStatement[73,80]
    expression: AssignmentExpression[73,79] operator="="
      left: TSNonNullExpression[73,75]
        expression: Identifier[73,74] name="a"
      right: Identifier[78,79] name="b"
  body[1]: ExpressionStatement[81,89]
    expression: BinaryExpression[81,88] operator="=="
      left: TSNonNullExpression[81,83]
        expression: Identifier[81,82] name="a"
      right: Identifier[87,88] name="b"
  body[2]: ExpressionStatement[90,103]
    expression: AssignmentExpression[90,102] operator="="
      left: ArrayPattern[90,98]
        elements: AssignmentPattern[91,97]
          left: TSNonNullExpression[91,93]
            expression: Identifier[91,92] name="c"
          right: Literal[96,97] value=1 raw="1"
      right: Identifier[101,102] name="d"
  body[3]: ClassDeclaration[104,124]
    id: Identifier[110,111] name="A"
    body: ClassBody[112,124]
      body: PropertyDefinition[116,122] definite
        key: Identifier[116,117] name="b"
        typeAnnotation: TSTypeAnnotation[118,121]
          typeAnnotation: TSTypeReference[120,121]
            typeName: Identifier[120,121] name="T"
  body[4]: ExpressionStatement[125,136]
    expression: BinaryExpression[125,135] operator="<"
      left: Identifier[125,126] name="x"
      right: TSTypeAssertion[130,134]
        typeAnnotation: TSTypeReference[131,132]
          typeName: Identifier[131,132] name="T"
        expression: Identifier[133,134] name="y"
  body[5]: ExpressionStatement[137,144]
    expression: BinaryExpression[137,143] operator="<<"
      left: Identifier[137,138] name="x"
      right: Identifier[142,143] name="y"
  body[6]: VariableDeclaration[145,176] kind="const"
    declarations: VariableDeclarator[151,175]
      id: Identifier[151,158] name="generic"
      init: TSTypeAssertion[161,175]
        typeAnnotation: TSFunctionType[163,173]
          typeParameters: TSTypeParameterDeclaration[163,166]
            params: TSTypeParameter[164,165]
              name: Identifier[164,165] name="T"
          returnType: TSTypeAnnotation[169,173]
            typeAnnotation: TSTypeReference[172,173]
              typeName: Identifier[172,173] name="T"
        expression: Identifier[174,175] name="x"
  body[7]: TSEnumDeclaration[177,215]
    id: Identifier[182,190] name="Computed"
    body: TSEnumBody[191,215]
      members[0]: TSEnumMember[193,202] computed
        id: Literal[194,197] value="a" raw="\"a\""
        initializer: Literal[201,202] value=1 raw="1"
      members[1]: TSEnumMember[204,213] computed
        id: TemplateLiteral[205,208]
          quasis: TemplateElement[206,207] value={"raw":"b","cooked":"b"} tail
        initializer: Literal[212,213] value=2 raw="2"
  body[8]: TSEnumDeclaration[216,269]
    id: Identifier[221,226] name="Lines"
    body: TSEnumBody[227,269]
      members[0]: TSEnumMember[229,245]
        id: Literal[229,241] value="a\n\n\n\nb" raw="\"a\\n\\n\\n\\nb\""
        initializer: Literal[244,245] value=1 raw="1"
      members[1]: TSEnumMember[247,267]
        id: Identifier[247,248] name="c"
        initializer: Literal[251,267] value="x\n\n\n\n\n\ny" raw="\"x\\n\\n\\n\\n\\n\\ny\""
  body[9]: TSTypeAliasDeclaration[270,299]
    id: Identifier[275,279] name="Text"
    typeAnnotation: TSLiteralType[282,298]
      literal: Literal[282,298] value="x\n\n\n\n\n\ny" raw="\"x\\n\\n\\n\\n\\n\\ny\""
  body[10]: TSTypeAliasDeclaration[300,341]
    id: Identifier[305,311] name="Module"
    typeAnnotation: TSImportType[314,340]
      source: Literal[321,337] value="x\n\n\n\n\n\ny" raw="\"x\\n\\n\\n\\n\\n\\ny\""
      qualifier: Identifier[339,340] name="Z"
  body[11]: ExpressionStatement[342,354]
    expression: TaggedTemplateExpression[342,353]
      tag: TSAsExpression[343,349]
        expression: Identifier[343,344] name="x"
        typeAnnotation: TSTypeReference[348,349]
          typeName: Identifier[348,349] name="T"
      quasi: TemplateLiteral[350,353]
        quasis: TemplateElement[351,352] value={"raw":"a","cooked":"a"} tail
  body[12]: ExpressionStatement[355,374]
    expression: TaggedTemplateExpression[355,373]
      tag: TSSatisfiesExpression[356,369]
        expression: Identifier[356,357] name="x"
        typeAnnotation: TSTypeReference[368,369]
          typeName: Identifier[368,369] name="T"
      quasi: TemplateLiteral[370,373]
        quasis: TemplateElement[371,372] value={"raw":"a","cooked":"a"} tail
  body[13]: ExpressionStatement[375,381]
    expression: TaggedTemplateExpression[375,380]
      tag: TSNonNullExpression[375,377]
        expression: Identifier[375,376] name="x"
      quasi: TemplateLiteral[377,380]
        quasis: TemplateElement[378,379] value={"raw":"a","cooked":"a"} tail
  body[14]: ExpressionStatement[382,392]
    expression: TaggedTemplateExpression[382,391]
      tag: TSTypeAssertion[383,387]
        typeAnnotation: TSTypeReference[384,385]
          typeName: Identifier[384,385] name="T"
        expression: Identifier[386,387] name="x"
      quasi: TemplateLiteral[388,391]
        quasis: TemplateElement[389,390] value={"raw":"a","cooked":"a"} tail
  body[15]: ExpressionStatement[393,403]
    expression: TaggedTemplateExpression[393,402]
      tag: TSInstantiationExpression[394,398]
        expression: Identifier[394,395] name="f"
        typeArguments: TSTypeParameterInstantiation[395,398]
          params: TSTypeReference[396,397]
            typeName: Identifier[396,397] name="T"
      quasi: TemplateLiteral[399,402]
        quasis: TemplateElement[400,401] value={"raw":"a","cooked":"a"} tail
  body[16]: ExpressionStatement[404,416]
    expression: BinaryExpression[404,415] operator="**"
      left: TSTypeAssertion[405,409]
        typeAnnotation: TSTypeReference[406,407]
          typeName: Identifier[406,407] name="T"
        expression: Identifier[408,409] name="x"
      right: Literal[414,415] value=2 raw="2"
  body[17]: ExpressionStatement[417,434]
    expression: BinaryExpression[417,433] operator="**"
      left: Literal[417,418] value=2 raw="2"
      right: TSTypeAssertion[423,432]
        typeAnnotation: TSNumberKeyword[424,430]
        expression: Identifier[431,432] name="x"
  body[18]: ExpressionStatement[435,454]
    expression: ArrayExpression[435,453]
      elements[0]: BinaryExpression[437,442] operator="<"
        left: Identifier[437,438] name="e"
        right: Identifier[441,442] name="f"
      elements[1]: BinaryExpression[445,452] operator=">"
        left: Identifier[445,446] name="g"
        right: Identifier[450,451] name="h"
  body[19]: ExpressionStatement[455,470]
    expression: ArrayExpression[455,469]
      elements[0]: BinaryExpression[457,462] operator="<"
        left: Identifier[457,458] name="e"
        right: Identifier[461,462] name="f"
      elements[1]: null
      elements[2]: Identifier[467,468] name="g"
  body[20]: ExpressionStatement[471,494]
    expression: CallExpression[471,493]
      callee: Identifier[471,472] name="f"
      arguments[0]: BinaryExpression[474,479] operator="<"
        left: Identifier[474,475] name="e"
        right: Identifier[478,479] name="f"
      arguments[1]: BinaryExpression[482,492] operator=">"
        left: Identifier[482,483] name="g"
        right: SequenceExpression[487,491]
          expressions[0]: Identifier[487,488] name="h"
          expressions[1]: Identifier[490,491] name="i"
  body[21]: ExpressionStatement[495,518]
    expression: CallExpression[495,517]
      callee: Identifier[495,496] name="f"
      arguments[0]: BinaryExpression[497,507] operator=">"
        left: Identifier[497,498] name="g"
        right: SequenceExpression[502,506]
          expressions[0]: Identifier[502,503] name="h"
          expressions[1]: Identifier[505,506] name="i"
      arguments[1]: BinaryExpression[510,515] operator="<"
        left: Identifier[510,511] name="e"
        right: Identifier[514,515] name="f"
  body[22]: ExpressionStatement[519,536]
    expression: SequenceExpression[519,535]
      expressions[0]: BinaryExpression[520,525] operator="<"
        left: Identifier[520,521] name="e"
        right: Identifier[524,525] name="f"
      expressions[1]: BinaryExpression[528,535] operator=">"
        left: Identifier[528,529] name="g"
        right: Identifier[533,534] name="h"
  body[23]: ExpressionStatement[537,549]
    expression: BinaryExpression[537,548] operator="&"
      left: BinaryExpression[538,543] operator="<"
        left: Identifier[538,539] name="e"
        right: Identifier[542,543] name="f"
      right: Identifier[547,548] name="g"
  body[24]: ExpressionStatement[550,561]
    expression: TSNonNullExpression[550,560]
      expression: AwaitExpression[551,558]
        argument: Identifier[557,558] name="x"
  body[25]: ExpressionStatement[562,571]
    expression: AwaitExpression[562,570]
      argument: TSNonNullExpression[568,570]
        expression: Identifier[568,569] name="x"
  body[26]: ExpressionStatement[572,587]
    expression: AwaitExpression[572,586]
      argument: TSAsExpression[579,585]
        expression: Identifier[579,580] name="x"
        typeAnnotation: TSTypeReference[584,585]
          typeName: Identifier[584,585] name="T"
  body[27]: ExpressionStatement[588,604]
    expression: UpdateExpression[588,603] operator="++"
      argument: TSAsExpression[589,600]
        expression: Identifier[589,595] name="yield_"
        typeAnnotation: TSTypeReference[599,600]
          typeName: Identifier[599,600] name="T"
  body[28]: ExpressionStatement[605,617]
    expression: TSAsExpression[605,616]
      expression: SequenceExpression[606,610]
        expressions[0]: Identifier[606,607] name="x"
        expressions[1]: Identifier[609,610] name="y"
      typeAnnotation: TSTypeReference[615,616]
        typeName: Identifier[615,616] name="T"
  body[29]: ExpressionStatement[618,633]
    expression: TSAsExpression[618,632]
      expression: ArrowFunctionExpression[619,626] expression
        body: Identifier[625,626] name="x"
      typeAnnotation: TSTypeReference[631,632]
        typeName: Identifier[631,632] name="T"
  body[30]: ExpressionStatement[634,651]
    expression: NewExpression[634,650]
      callee: TSAsExpression[639,647]
        expression: Identifier[639,640] name="x"
        typeAnnotation: TSAnyKeyword[644,647]
  body[31]: ExpressionStatement[652,663]
    expression: NewExpression[652,662]
      callee: TSNonNullExpression[657,659]
        expression: Identifier[657,658] name="x"
  body[32]: ExpressionStatement[664,677]
    expression: NewExpression[664,676]
      callee: MemberExpression[668,674]
        object: TSNonNullExpression[668,672]
          expression: MemberExpression[668,671]
            object: Identifier[668,669] name="x"
            property: Identifier[670,671] name="y"
        property: Identifier[673,674] name="z"
  body[33]: ExpressionStatement[678,688]
    expression: MemberExpression[678,687]
      object: TSNonNullExpression[678,685]
        expression: ChainExpression[679,683]
          expression: MemberExpression[679,683] optional
            object: Identifier[679,680] name="x"
            property: Identifier[682,683] name="y"
      property: Identifier[686,687] name="z"
  body[34]: ExpressionStatement[689,697]
    expression: ChainExpression[689,696]
      expression: MemberExpression[689,696]
        object: TSNonNullExpression[689,694]
          expression: MemberExpression[689,693] optional
            object: Identifier[689,690] name="x"
            property: Identifier[692,693] name="y"
        property: Identifier[695,696] name="z"
  body[35]: ExpressionStatement[698,711]
    expression: TSNonNullExpression[698,710]
      expression: ConditionalExpression[699,708]
        test: Identifier[699,700] name="a"
        consequent: Identifier[703,704] name="b"
        alternate: Identifier[707,708] name="c"
  body[36]: TSTypeAliasDeclaration[712,784]
    id: Identifier[717,721] name="Keys"
    typeAnnotation: TSUnionType[724,783]
      types[0]: TSArrayType[724,735]
        elementType: TSTypeOperator[725,732] operator="keyof"
          typeAnnotation: TSTypeReference[731,732]
            typeName: Identifier[731,732] name="T"
      types[1]: TSArrayType[738,750]
        elementType: TSTypeQuery[739,747]
          exprName: Identifier[746,747] name="x"
      types[2]: TSArrayType[753,768]
        elementType: TSConstructorType[754,765]
          returnType: TSTypeAnnotation[761,765]
            typeAnnotation: TSTypeReference[764,765]
              typeName: Identifier[764,765] name="T"
      types[3]: TSIndexedAccessType[771,783]
        objectType: TSUnionType[772,777]
          types[0]: TSTypeReference[772,773]
            typeName: Identifier[772,773] name="A"
          types[1]: TSTypeReference[776,777]
            typeName: Identifier[776,777] name="B"
        indexType: TSLiteralType[779,782]
          literal: Literal[779,782] value="c" raw="\"c\""
  body[37]: TSTypeAliasDeclaration[785,816]
    id: Identifier[790,798] name="Infinite"
    typeAnnotation: TSUnionType[801,815]
      types[0]: TSLiteralType[801,806]
        literal: Literal[801,806] value=null raw="1e999"
      types[1]: TSLiteralType[809,815]
        literal: UnaryExpression[809,815] prefix operator="-"
          argument: Literal[810,815] value=null raw="1e999"
  body[38]: ExpressionStatement[817,828]
    expression: TSAsExpression[817,827]
      expression: Identifier[817,818] name="x"
      typeAnnotation: TSLiteralType[822,827]
        literal: Literal[822,827] value=null raw="1e999"
  body[39]: TSEnumDeclaration[829,856]
    id: Identifier[834,840] name="Tagged"
    body: TSEnumBody[841,856]
      members: TSEnumMember[843,854]
        id: Identifier[843,844] name="a"
        initializer: TaggedTemplateExpression[847,854]
          tag: Identifier[847,848] name="f"
          quasi: TemplateLiteral[848,854]
            quasis: TemplateElement[849,853] value={"raw":"\\x61","cooked":"a"} tail
```

## prints {"typescript":true,"mode":"beautify"}: code

```
a! = b;
a! == b;
[c! = 1] = d;
class A {
  b!: T;
}
x < <T>y;
x << y;
const generic = < <T>() => T>x;
enum Computed {
  ["a"] = 1,
  [`b`] = 2,
}
enum Lines {
  "a\n\n\n\nb" = 1,
  c = "x\n\n\n\n\n\ny",
}
type Text = "x\n\n\n\n\n\ny";
type Module = import("x\n\n\n\n\n\ny").Z;
(x as T)`a`;
(x satisfies T)`a`;
x!`a`;
(<T>x)`a`;
(f<T>)`a`;
(<T>x) ** 2;
2 ** <number>x;
[(e < f), g > h];
[e < f, , g];
f((e < f), g > (h, i));
f(g > (h, i), e < f);
(e < f), g > h;
(e < f) & g;
(await x)!;
await x!;
await (x as T);
(yield_ as T)++;
(x, y) as T;
(() => x) as T;
new (x as any)();
new x!();
new x.y!.z();
(x?.y)!.z;
x?.y!.z;
(a ? b : c)!;
type Keys = (keyof T)[] | (typeof x)[] | (new () => T)[] | (A | B)["c"];
type Infinite = 1e999 | -1e999;
x as 1e999;
enum Tagged {
  a = f`\x61`,
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
a! =b;a! ==b;[c! =1]=d;class A{b!:T}x< <T>y;x<<y;const generic=< <T>()=>T>x;enum Computed{["a"]=1,[`b`]=2}enum Lines{"a\n\n\n\nb"=1,c="x\n\n\n\n\n\ny"}type Text="x\n\n\n\n\n\ny";type Module=import("x\n\n\n\n\n\ny").Z;(x as T)`a`;(x satisfies T)`a`;x!`a`;(<T>x)`a`;(f<T>)`a`;(<T>x)**2;2**<number>x;[(e<f),g>h];[e<f,,g];f((e<f),g>(h,i));f(g>(h,i),e<f);(e<f),g>h;(e<f)&g;(await x)!;await x!;await(x as T);(yield_ as T)++;(x,y)as T;(()=>x)as T;new(x as any);new x!;new x.y!.z;(x?.y)!.z;x?.y!.z;(a?b:c)!;type Keys=(keyof T)[]|(typeof x)[]|(new()=>T)[]|(A|B)["c"];type Infinite=1e999|-1e999;x as 1e999;enum Tagged{a=f`\x61`}
```
