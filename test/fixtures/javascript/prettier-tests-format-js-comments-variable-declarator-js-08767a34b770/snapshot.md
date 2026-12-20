## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] comment[11,21|13,21|11,13]// {[22,23] name[26,29] :[29,30] string[31,36|32,35]="val" }[37,38] name[40,43] name[44,48] comment[49,59|51,59|49,51]// =[60,61] {[62,63] name[66,69] :[69,70] string[71,76|72,75]="val" }[77,78] name[80,83] name[84,88] =[89,90] {[91,92] comment[93,103|95,103|93,95]// name[106,109] :[109,110] string[111,116|112,115]="val" }[117,118] name[120,123] name[124,128] =[129,130] {[131,132] comment[135,145|137,145|135,137]// name[148,151] :[151,152] string[153,158|154,157]="val" }[159,160] name[162,165] name[166,170] =[171,172] comment[173,183|175,183|173,175]// [[184,185] string[188,193|189,192]="val" ][194,195] name[197,200] name[201,205] comment[206,216|208,216|206,208]// =[217,218] [[219,220] string[223,228|224,227]="val" ][229,230] name[232,235] name[236,240] =[241,242] [[243,244] comment[245,255|247,255|245,247]// string[258,263|259,262]="val" ][264,265] name[267,270] name[271,275] =[276,277] [[278,279] comment[282,292|284,292|282,284]// string[295,300|296,299]="val" ][301,302] name[304,307] name[308,312] =[313,314] comment[315,325|317,325|315,317]// `[326,327] template[327,330] `[330,331] ;[331,332] name[334,337] name[338,343] =[344,345] comment[346,356|348,356|346,348]// `[357,358] template[358,367] `[367,368] ;[368,369] name[371,374] name[375,380] =[381,382] comment[383,393|385,393|383,385]// name[394,397] `[397,398] template[398,401] `[401,402] ;[402,403] name[405,408] name[409,414] =[415,416] comment[417,427|419,427|417,419]// name[428,431] `[431,432] template[432,441] `[441,442] ;[442,443] name[445,448] comment[449,459|451,459|449,451]// name[462,466] =[467,468] string[469,474|470,473]="val" ;[474,475] name[477,480] comment[481,491|483,491|481,483]// name[494,498] =[499,500] string[501,506|502,505]="val" ,[506,507] name[510,513] =[514,515] string[516,521|517,520]="val" ;[521,522] const[524,529] name[530,534] =[535,536] num[537,540] comment[541,564|543,564|541,543]// ;[565,566] [[566,567] string[567,570|568,569]="2" ,[570,571] string[572,575|573,574]="3" ][575,576] .[576,577] name[577,584] ([584,585] name[585,586] =>[587,589] name[590,597] .[597,598] name[598,601] ([601,602] name[602,603] )[603,604] )[604,605] end=606
```

## parses: tree

```
Program[0,606] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="let"
    declarations: VariableDeclarator[4,38]
      id: Identifier[4,8] name="obj1"
      init: ObjectExpression[22,38]
        properties: Property[26,36] kind="init"
          key: Identifier[26,29] name="key"
          value: Literal[31,36] value="val" raw="'val'"
  body[1]: VariableDeclaration[40,78] kind="let"
    declarations: VariableDeclarator[44,78]
      id: Identifier[44,48] name="obj2"
      init: ObjectExpression[62,78]
        properties: Property[66,76] kind="init"
          key: Identifier[66,69] name="key"
          value: Literal[71,76] value="val" raw="'val'"
  body[2]: VariableDeclaration[80,118] kind="let"
    declarations: VariableDeclarator[84,118]
      id: Identifier[84,88] name="obj3"
      init: ObjectExpression[91,118]
        properties: Property[106,116] kind="init"
          key: Identifier[106,109] name="key"
          value: Literal[111,116] value="val" raw="'val'"
  body[3]: VariableDeclaration[120,160] kind="let"
    declarations: VariableDeclarator[124,160]
      id: Identifier[124,128] name="obj4"
      init: ObjectExpression[131,160]
        properties: Property[148,158] kind="init"
          key: Identifier[148,151] name="key"
          value: Literal[153,158] value="val" raw="'val'"
  body[4]: VariableDeclaration[162,195] kind="let"
    declarations: VariableDeclarator[166,195]
      id: Identifier[166,170] name="obj5"
      init: ArrayExpression[184,195]
        elements: Literal[188,193] value="val" raw="'val'"
  body[5]: VariableDeclaration[197,230] kind="let"
    declarations: VariableDeclarator[201,230]
      id: Identifier[201,205] name="obj6"
      init: ArrayExpression[219,230]
        elements: Literal[223,228] value="val" raw="'val'"
  body[6]: VariableDeclaration[232,265] kind="let"
    declarations: VariableDeclarator[236,265]
      id: Identifier[236,240] name="obj7"
      init: ArrayExpression[243,265]
        elements: Literal[258,263] value="val" raw="'val'"
  body[7]: VariableDeclaration[267,302] kind="let"
    declarations: VariableDeclarator[271,302]
      id: Identifier[271,275] name="obj8"
      init: ArrayExpression[278,302]
        elements: Literal[295,300] value="val" raw="'val'"
  body[8]: VariableDeclaration[304,332] kind="let"
    declarations: VariableDeclarator[308,331]
      id: Identifier[308,312] name="obj9"
      init: TemplateLiteral[326,331]
        quasis: TemplateElement[327,330] value={"raw":"val","cooked":"val"} tail
  body[9]: VariableDeclaration[334,369] kind="let"
    declarations: VariableDeclarator[338,368]
      id: Identifier[338,343] name="obj10"
      init: TemplateLiteral[357,368]
        quasis: TemplateElement[358,367] value={"raw":"\nval\nval\n","cooked":"\nval\nval\n"} tail
  body[10]: VariableDeclaration[371,403] kind="let"
    declarations: VariableDeclarator[375,402]
      id: Identifier[375,380] name="obj11"
      init: TaggedTemplateExpression[394,402]
        tag: Identifier[394,397] name="tag"
        quasi: TemplateLiteral[397,402]
          quasis: TemplateElement[398,401] value={"raw":"val","cooked":"val"} tail
  body[11]: VariableDeclaration[405,443] kind="let"
    declarations: VariableDeclarator[409,442]
      id: Identifier[409,414] name="obj12"
      init: TaggedTemplateExpression[428,442]
        tag: Identifier[428,431] name="tag"
        quasi: TemplateLiteral[431,442]
          quasis: TemplateElement[432,441] value={"raw":"\nval\nval\n","cooked":"\nval\nval\n"} tail
  body[12]: VariableDeclaration[445,475] kind="let"
    declarations: VariableDeclarator[462,474]
      id: Identifier[462,466] name="foo1"
      init: Literal[469,474] value="val" raw="'val'"
  body[13]: VariableDeclaration[477,522] kind="let"
    declarations[0]: VariableDeclarator[494,506]
      id: Identifier[494,498] name="foo2"
      init: Literal[501,506] value="val" raw="'val'"
    declarations[1]: VariableDeclarator[510,521]
      id: Identifier[510,513] name="bar"
      init: Literal[516,521] value="val" raw="'val'"
  body[14]: VariableDeclaration[524,566] kind="const"
    declarations: VariableDeclarator[530,540]
      id: Identifier[530,534] name="foo3"
      init: Literal[537,540] value=123 raw="123"
  body[15]: ExpressionStatement[566,605]
    expression: CallExpression[566,605]
      callee: MemberExpression[566,584]
        object: ArrayExpression[566,576]
          elements[0]: Literal[567,570] value="2" raw="\"2\""
          elements[1]: Literal[572,575] value="3" raw="\"3\""
        property: Identifier[577,584] name="forEach"
      arguments: ArrowFunctionExpression[585,604] expression
        params: Identifier[585,586] name="x"
        body: CallExpression[590,604]
          callee: MemberExpression[590,601]
            object: Identifier[590,597] name="console"
            property: Identifier[598,601] name="log"
          arguments: Identifier[602,603] name="x"
```

## prints {"mode":"beautify"}: code

```
let obj1 = {
  key: "val",
};

let obj2 = {
  key: "val",
};

let obj3 = {
  key: "val",
};

let obj4 = {
  key: "val",
};

let obj5 = ["val"];

let obj6 = ["val"];

let obj7 = ["val"];

let obj8 = ["val"];

let obj9 = `val`;

let obj10 = `
val
val
`;

let obj11 = tag`val`;

let obj12 = tag`
val
val
`;

let foo1 = "val";

let foo2 = "val", bar = "val";

const foo3 = 123;
["2", "3"].forEach((x) => console.log(x));
```

## prints {"mode":"minify"}: code

```
let obj1={key:"val"};let obj2={key:"val"};let obj3={key:"val"};let obj4={key:"val"};let obj5=["val"];let obj6=["val"];let obj7=["val"];let obj8=["val"];let obj9=`val`;let obj10=`\nval\nval\n`;let obj11=tag`val`;let obj12=tag`
val
val
`;let foo1="val";let foo2="val",bar="val";const foo3=123;["2","3"].forEach(x=>console.log(x));
```

## prints {"mode":"copy"}: code

```
let obj1 = // Comment
{
  key: 'val'
}

let obj2 // Comment
= {
  key: 'val'
}

let obj3 = { // Comment
  key: 'val'
}

let obj4 = {
  // Comment
  key: 'val'
}

let obj5 = // Comment
[
  'val'
]

let obj6 // Comment
= [
  'val'
]

let obj7 = [ // Comment
  'val'
]

let obj8 = [
  // Comment
  'val'
]

let obj9 = // Comment
`val`;

let obj10 = // Comment
`
val
val
`;

let obj11 = // Comment
tag`val`;

let obj12 = // Comment
tag`
val
val
`;

let // Comment
  foo1 = 'val';

let // Comment
  foo2 = 'val',
  bar = 'val';

const foo3 = 123
// Nothing to see here.
;["2", "3"].forEach(x => console.log(x))

```
