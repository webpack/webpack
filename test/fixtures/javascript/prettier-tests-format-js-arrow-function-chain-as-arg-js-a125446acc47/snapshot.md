## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] .[11,12] name[12,13] ([13,14] ([17,18] name[23,24] =[25,26] string[27,87|28,86]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" ,[87,88] name[93,94] =[95,96] string[97,157|98,156]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" )[160,161] =>[162,164] ([167,168] name[168,169] )[169,170] =>[171,173] num[178,179] )[180,181] ;[181,182] const[184,189] name[190,191] =[192,193] name[194,195] .[195,196] name[196,197] ([197,198] ([201,202] name[207,208] =[209,210] string[211,271|212,270]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" ,[271,272] name[277,278] =[279,280] string[281,341|282,340]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" )[344,345] =>[346,348] ([351,352] name[352,353] )[353,354] =>[355,357] num[362,363] )[364,365] ([365,366] name[366,367] )[367,368] ;[368,369] const[371,376] name[377,378] =[379,380] name[381,382] .[382,383] name[383,384] ([384,385] num[388,389] ,[389,390] ([393,394] name[399,400] =[401,402] string[403,463|404,462]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" ,[463,464] name[469,470] =[471,472] string[473,533|474,532]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" )[536,537] =>[538,540] ([543,544] name[544,545] )[545,546] =>[547,549] num[554,555] )[556,557] ([557,558] name[558,559] )[559,560] ;[560,561] const[563,568] name[569,570] =[571,572] name[573,574] .[574,575] name[575,576] ([576,577] ([580,581] name[586,587] =[588,589] string[590,650|591,649]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" ,[650,651] name[656,657] =[658,659] string[660,720|661,719]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" )[723,724] =>[725,727] ([730,731] name[731,732] )[732,733] =>[734,736] num[741,742] ,[742,743] num[746,747] )[748,749] ([749,750] name[750,751] )[751,752] ;[752,753] end=755
```

## parses: tree

```
Program[0,755] sourceType="module"
  body[0]: VariableDeclaration[0,182] kind="const"
    declarations: VariableDeclarator[6,181]
      id: Identifier[6,7] name="w"
      init: CallExpression[10,181]
        callee: MemberExpression[10,13]
          object: Identifier[10,11] name="a"
          property: Identifier[12,13] name="b"
        arguments: ArrowFunctionExpression[17,179] expression
          params[0]: AssignmentPattern[23,87]
            left: Identifier[23,24] name="c"
            right: Literal[27,87] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
          params[1]: AssignmentPattern[93,157]
            left: Identifier[93,94] name="d"
            right: Literal[97,157] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
          body: ArrowFunctionExpression[167,179] expression
            params: Identifier[168,169] name="e"
            body: Literal[178,179] value=0 raw="0"
  body[1]: VariableDeclaration[184,369] kind="const"
    declarations: VariableDeclarator[190,368]
      id: Identifier[190,191] name="x"
      init: CallExpression[194,368]
        callee: CallExpression[194,365]
          callee: MemberExpression[194,197]
            object: Identifier[194,195] name="a"
            property: Identifier[196,197] name="b"
          arguments: ArrowFunctionExpression[201,363] expression
            params[0]: AssignmentPattern[207,271]
              left: Identifier[207,208] name="c"
              right: Literal[211,271] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            params[1]: AssignmentPattern[277,341]
              left: Identifier[277,278] name="d"
              right: Literal[281,341] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            body: ArrowFunctionExpression[351,363] expression
              params: Identifier[352,353] name="e"
              body: Literal[362,363] value=0 raw="0"
        arguments: Identifier[366,367] name="x"
  body[2]: VariableDeclaration[371,561] kind="const"
    declarations: VariableDeclarator[377,560]
      id: Identifier[377,378] name="y"
      init: CallExpression[381,560]
        callee: CallExpression[381,557]
          callee: MemberExpression[381,384]
            object: Identifier[381,382] name="a"
            property: Identifier[383,384] name="b"
          arguments[0]: Literal[388,389] value=1 raw="1"
          arguments[1]: ArrowFunctionExpression[393,555] expression
            params[0]: AssignmentPattern[399,463]
              left: Identifier[399,400] name="c"
              right: Literal[403,463] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            params[1]: AssignmentPattern[469,533]
              left: Identifier[469,470] name="d"
              right: Literal[473,533] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            body: ArrowFunctionExpression[543,555] expression
              params: Identifier[544,545] name="e"
              body: Literal[554,555] value=0 raw="0"
        arguments: Identifier[558,559] name="x"
  body[3]: VariableDeclaration[563,753] kind="const"
    declarations: VariableDeclarator[569,752]
      id: Identifier[569,570] name="z"
      init: CallExpression[573,752]
        callee: CallExpression[573,749]
          callee: MemberExpression[573,576]
            object: Identifier[573,574] name="a"
            property: Identifier[575,576] name="b"
          arguments[0]: ArrowFunctionExpression[580,742] expression
            params[0]: AssignmentPattern[586,650]
              left: Identifier[586,587] name="c"
              right: Literal[590,650] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            params[1]: AssignmentPattern[656,720]
              left: Identifier[656,657] name="d"
              right: Literal[660,720] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
            body: ArrowFunctionExpression[730,742] expression
              params: Identifier[731,732] name="e"
              body: Literal[741,742] value=0 raw="0"
          arguments[1]: Literal[746,747] value=2 raw="2"
        arguments: Identifier[750,751] name="x"
```

## prints {"mode":"beautify"}: code

```
const w =
  a.b(
    (
      c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
      d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
    ) => (e) => 0
  );

const x =
  a.b(
    (
      c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
      d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
    ) => (e) => 0
  )(x);

const y =
  a.b(
    1,
    (
      c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
      d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
    ) => (e) => 0
  )(x);

const z =
  a.b(
    (
      c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
      d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
    ) => (e) => 0,
    2
  )(x);
```

## prints {"mode":"minify"}: code

```
const w=a.b((c="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",d="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef")=>e=>0);const x=a.b((c="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",d="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef")=>e=>0)(x);const y=a.b(1,(c="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",d="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef")=>e=>0)(x);const z=a.b((c="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",d="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef")=>e=>0,2)(x);
```

## prints {"mode":"copy"}: code

```
const w = a.b(
  (
    c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
    d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
  ) =>
  (e) =>
    0
);

const x = a.b(
  (
    c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
    d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
  ) =>
  (e) =>
    0
)(x);

const y = a.b(
  1,
  (
    c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
    d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
  ) =>
  (e) =>
    0
)(x);

const z = a.b(
  (
    c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
    d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
  ) =>
  (e) =>
    0,
  2
)(x);


```
