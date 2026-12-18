## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] `[10,11] template[11,19] ${[19,21] name[21,30] }[30,31] template[31,31] `[31,32] ;[32,33] var[42,45] name[46,49] =[50,51] `[52,53] template[53,61] ${[61,63] name[63,66] }[66,67] template[67,67] `[67,68] ;[68,69] var[78,81] name[82,85] =[86,87] `[88,89] template[89,97] ${[97,99] null[99,103] }[103,104] template[104,104] `[104,105] ;[105,106] var[115,118] name[119,125] =[126,127] `[128,129] template[129,137] ${[137,139] name[139,147] }[147,148] template[148,148] `[148,149] ;[149,150] var[159,162] name[163,169] =[170,171] string[172,188|173,187]="This is ${1/0}" ;[188,189] var[198,201] name[202,208] =[209,210] string[211,227|212,226]="This is ${1/0}" ;[227,228] var[237,240] name[241,247] =[248,249] string[250,266|251,265]="This is ${NaN}" ;[266,267] var[276,279] name[280,286] =[287,288] string[289,306|290,305]="This is ${null}" ;[306,307] var[316,319] name[320,326] =[327,328] `[329,330] template[330,338] ${[338,340] num[340,341] /[341,342] num[342,343] }[343,344] template[344,344] `[344,345] ;[345,346] var[355,358] name[359,365] =[366,367] `[368,369] template[369,377] ${[377,379] num[379,380] /[380,381] num[381,382] }[382,383] template[383,383] `[383,384] ;[384,385] var[394,397] name[398,404] =[405,406] string[407,423|408,422]="This is ${0/0}" ;[423,424] var[433,436] name[437,443] =[444,445] string[446,462|447,461]="This is ${0/0}" ;[462,463] var[473,476] name[477,478] =[479,480] `[481,482] template[482,482] ${[482,484] num[484,485] **[485,487] num[487,489] }[489,490] template[490,490] `[490,491] ;[491,492] comment[493,530|495,530|493,495]// var[539,542] name[543,544] =[545,546] `[547,548] template[548,548] ${[548,550] num[550,551] **[551,553] num[553,555] }[555,556] template[556,556] `[556,557] ;[557,558] comment[559,597|561,597|559,561]// var[606,609] name[610,611] =[612,613] `[614,615] template[615,615] ${[615,617] num[617,618] **[618,620] num[620,622] }[622,623] template[623,623] `[623,624] ;[624,625] comment[626,665|628,665|626,628]// end=666
```

## parses: tree

```
Program[0,666] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,7] name="foo"
      init: TemplateLiteral[10,32]
        quasis[0]: TemplateElement[11,19] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
        expressions: Identifier[21,30] name="undefined"
  body[1]: VariableDeclaration[42,69] kind="var"
    declarations: VariableDeclarator[46,68]
      id: Identifier[46,49] name="bar"
      init: TemplateLiteral[52,68]
        quasis[0]: TemplateElement[53,61] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[67,67] value={"raw":"","cooked":""} tail
        expressions: Identifier[63,66] name="NaN"
  body[2]: VariableDeclaration[78,106] kind="var"
    declarations: VariableDeclarator[82,105]
      id: Identifier[82,85] name="baz"
      init: TemplateLiteral[88,105]
        quasis[0]: TemplateElement[89,97] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[104,104] value={"raw":"","cooked":""} tail
        expressions: Literal[99,103] raw="null"
  body[3]: VariableDeclaration[115,150] kind="var"
    declarations: VariableDeclarator[119,149]
      id: Identifier[119,125] name="foofoo"
      init: TemplateLiteral[128,149]
        quasis[0]: TemplateElement[129,137] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[148,148] value={"raw":"","cooked":""} tail
        expressions: Identifier[139,147] name="Infinity"
  body[4]: VariableDeclaration[159,189] kind="var"
    declarations: VariableDeclarator[163,188]
      id: Identifier[163,169] name="foobar"
      init: Literal[172,188] value="This is ${1/0}" raw="\"This is ${1/0}\""
  body[5]: VariableDeclaration[198,228] kind="var"
    declarations: VariableDeclarator[202,227]
      id: Identifier[202,208] name="foobaz"
      init: Literal[211,227] value="This is ${1/0}" raw="'This is ${1/0}'"
  body[6]: VariableDeclaration[237,267] kind="var"
    declarations: VariableDeclarator[241,266]
      id: Identifier[241,247] name="barfoo"
      init: Literal[250,266] value="This is ${NaN}" raw="\"This is ${NaN}\""
  body[7]: VariableDeclaration[276,307] kind="var"
    declarations: VariableDeclarator[280,306]
      id: Identifier[280,286] name="bazfoo"
      init: Literal[289,306] value="This is ${null}" raw="\"This is ${null}\""
  body[8]: VariableDeclaration[316,346] kind="var"
    declarations: VariableDeclarator[320,345]
      id: Identifier[320,326] name="bazbaz"
      init: TemplateLiteral[329,345]
        quasis[0]: TemplateElement[330,338] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[344,344] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[340,343] operator="/"
          left: Literal[340,341] value=1 raw="1"
          right: Literal[342,343] value=0 raw="0"
  body[9]: VariableDeclaration[355,385] kind="var"
    declarations: VariableDeclarator[359,384]
      id: Identifier[359,365] name="barbar"
      init: TemplateLiteral[368,384]
        quasis[0]: TemplateElement[369,377] value={"raw":"This is ","cooked":"This is "}
        quasis[1]: TemplateElement[383,383] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[379,382] operator="/"
          left: Literal[379,380] value=0 raw="0"
          right: Literal[381,382] value=0 raw="0"
  body[10]: VariableDeclaration[394,424] kind="var"
    declarations: VariableDeclarator[398,423]
      id: Identifier[398,404] name="barbar"
      init: Literal[407,423] value="This is ${0/0}" raw="\"This is ${0/0}\""
  body[11]: VariableDeclaration[433,463] kind="var"
    declarations: VariableDeclarator[437,462]
      id: Identifier[437,443] name="barber"
      init: Literal[446,462] value="This is ${0/0}" raw="'This is ${0/0}'"
  body[12]: VariableDeclaration[473,492] kind="var"
    declarations: VariableDeclarator[477,491]
      id: Identifier[477,478] name="a"
      init: TemplateLiteral[481,491]
        quasis[0]: TemplateElement[482,482] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[490,490] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[484,489] operator="**"
          left: Literal[484,485] value=4 raw="4"
          right: Literal[487,489] value=11 raw="11"
  body[13]: VariableDeclaration[539,558] kind="var"
    declarations: VariableDeclarator[543,557]
      id: Identifier[543,544] name="b"
      init: TemplateLiteral[547,557]
        quasis[0]: TemplateElement[548,548] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[556,556] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[550,555] operator="**"
          left: Literal[550,551] value=4 raw="4"
          right: Literal[553,555] value=12 raw="12"
  body[14]: VariableDeclaration[606,625] kind="var"
    declarations: VariableDeclarator[610,624]
      id: Identifier[610,611] name="c"
      init: TemplateLiteral[614,624]
        quasis[0]: TemplateElement[615,615] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[623,623] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[617,622] operator="**"
          left: Literal[617,618] value=4 raw="4"
          right: Literal[620,622] value=14 raw="14"
```

## prints {"mode":"beautify"}: code

```
var foo = `This is ${undefined}`;
var bar = `This is ${NaN}`;
var baz = `This is ${null}`;
var foofoo = `This is ${Infinity}`;
var foobar = "This is ${1/0}";
var foobaz = "This is ${1/0}";
var barfoo = "This is ${NaN}";
var bazfoo = "This is ${null}";
var bazbaz = `This is ${1 / 0}`;
var barbar = `This is ${0 / 0}`;
var barbar = "This is ${0/0}";
var barber = "This is ${0/0}";

var a = `${4 ** 11}`;
var b = `${4 ** 12}`;
var c = `${4 ** 14}`;
```

## prints {"mode":"minify"}: code

```
var foo=`This is ${undefined}`;var bar=`This is ${NaN}`;var baz=`This is ${null}`;var foofoo=`This is ${Infinity}`;var foobar="This is ${1/0}";var foobaz="This is ${1/0}";var barfoo="This is ${NaN}";var bazfoo="This is ${null}";var bazbaz=`This is ${1/0}`;var barbar=`This is ${0/0}`;var barbar="This is ${0/0}";var barber="This is ${0/0}";var a=`${4**11}`;var b=`${4**12}`;var c=`${4**14}`;
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var foo="This is undefined",bar="This is NaN",baz="This is null",foofoo=`This is ${1/0}`,foobar="This is ${1/0}",foobaz="This is ${1/0}",barfoo="This is ${NaN}",bazfoo="This is ${null}",bazbaz=`This is ${1/0}`,barbar="This is NaN",barbar="This is ${0/0}",barber="This is ${0/0}",a="4194304",b=`${4**12}`,c=`${4**14}`;
```

## prints {"mode":"copy"}: code

```
var foo = `This is ${undefined}`;
        var bar = `This is ${NaN}`;
        var baz = `This is ${null}`;
        var foofoo = `This is ${Infinity}`;
        var foobar = "This is ${1/0}";
        var foobaz = 'This is ${1/0}';
        var barfoo = "This is ${NaN}";
        var bazfoo = "This is ${null}";
        var bazbaz = `This is ${1/0}`;
        var barbar = `This is ${0/0}`;
        var barbar = "This is ${0/0}";
        var barber = 'This is ${0/0}';

        var a = `${4**11}`; // 8 in template vs 7 chars - 4194304
        var b = `${4**12}`; // 8 in template vs 8 chars - 16777216
        var c = `${4**14}`; // 8 in template vs 9 chars - 268435456

```
