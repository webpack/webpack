## tokenizes: tokens

```
comment[0,21|2,19|0,2]/* ([21,22] name[22,30] .[30,31] name[31,39] )[39,40] .[40,41] name[41,49] =[50,51] true[52,56] ;[56,57] ([58,59] comment[59,80|61,78|59,61]/* ([80,81] name[81,89] .[89,90] name[90,98] )[98,99] )[99,100] .[100,101] name[101,109] =[110,111] true[112,116] ;[116,117] const[119,124] name[125,129] =[130,131] comment[132,153|134,151|132,134]/* ([153,154] name[154,162] .[162,163] name[163,171] )[171,172] .[172,173] name[173,181] ;[181,182] const[184,189] name[190,194] =[195,196] comment[197,237|199,235|197,199]/* ([244,245] name[245,249] .[249,250] name[250,257] ([257,258] name[258,266] .[266,267] name[267,283] ,[283,284] name[285,299] ,[299,300] name[301,310] )[310,311] )[311,312] ;[312,313] const[315,320] name[321,325] =[326,327] comment[328,368|330,366|328,330]/* ([369,370] name[370,374] .[374,375] name[375,382] ([382,383] name[383,391] .[391,392] name[392,408] ,[408,409] name[410,424] ,[424,425] name[426,435] )[435,436] )[436,437] ;[437,438] const[440,445] name[446,451] =[452,453] comment[454,490|456,488|454,456]/* ([491,492] name[492,497] )[497,498] ;[498,499] const[501,506] name[507,510] =[511,512] comment[513,534|515,532|513,515]/* ([537,538] name[538,541] )[541,542] ;[542,543] const[545,550] name[551,555] =[556,557] comment[558,598|560,596|558,560]/* ([599,600] name[600,603] )[603,604] ;[604,605] end=606
```

## parses: tree

```
Program[0,606] sourceType="module"
  body[0]: ExpressionStatement[21,57]
    expression: AssignmentExpression[21,56] operator="="
      left: MemberExpression[21,49]
        object: MemberExpression[22,39]
          object: Identifier[22,30] name="myObject"
          property: Identifier[31,39] name="property"
        property: Identifier[41,49] name="someProp"
      right: Literal[52,56] value=true raw="true"
  body[1]: ExpressionStatement[58,117]
    expression: AssignmentExpression[58,116] operator="="
      left: MemberExpression[58,109]
        object: MemberExpression[81,98]
          object: Identifier[81,89] name="myObject"
          property: Identifier[90,98] name="property"
        property: Identifier[101,109] name="someProp"
      right: Literal[112,116] value=true raw="true"
  body[2]: VariableDeclaration[119,182] kind="const"
    declarations: VariableDeclarator[125,181]
      id: Identifier[125,129] name="prop"
      init: MemberExpression[153,181]
        object: MemberExpression[154,171]
          object: Identifier[154,162] name="myObject"
          property: Identifier[163,171] name="property"
        property: Identifier[173,181] name="someProp"
  body[3]: VariableDeclaration[184,313] kind="const"
    declarations: VariableDeclarator[190,312]
      id: Identifier[190,194] name="test"
      init: CallExpression[245,311]
        callee: MemberExpression[245,257]
          object: Identifier[245,249] name="goog"
          property: Identifier[250,257] name="partial"
        arguments[0]: MemberExpression[258,283]
          object: Identifier[258,266] name="NewThing"
          property: Identifier[267,283] name="onTemplateChange"
        arguments[1]: Identifier[285,299] name="rationaleField"
        arguments[2]: Identifier[301,310] name="typeField"
  body[4]: VariableDeclaration[315,438] kind="const"
    declarations: VariableDeclarator[321,437]
      id: Identifier[321,325] name="foo1"
      init: CallExpression[370,436]
        callee: MemberExpression[370,382]
          object: Identifier[370,374] name="goog"
          property: Identifier[375,382] name="partial"
        arguments[0]: MemberExpression[383,408]
          object: Identifier[383,391] name="NewThing"
          property: Identifier[392,408] name="onTemplateChange"
        arguments[1]: Identifier[410,424] name="rationaleField"
        arguments[2]: Identifier[426,435] name="typeField"
  body[5]: VariableDeclaration[440,499] kind="const"
    declarations: VariableDeclarator[446,498]
      id: Identifier[446,451] name="model"
      init: Identifier[492,497] name="model"
  body[6]: VariableDeclaration[501,543] kind="const"
    declarations: VariableDeclarator[507,542]
      id: Identifier[507,510] name="foo"
      init: Identifier[538,541] name="bar"
  body[7]: VariableDeclaration[545,605] kind="const"
    declarations: VariableDeclarator[551,604]
      id: Identifier[551,555] name="foo2"
      init: Identifier[600,603] name="foo"
```

## prints {"mode":"beautify"}: code

```
myObject.property.someProp = true;
myObject.property.someProp = true;

const prop = myObject.property.someProp;

const test = goog.partial(NewThing.onTemplateChange, rationaleField, typeField);

const foo1 = goog.partial(NewThing.onTemplateChange, rationaleField, typeField);

const model = model;

const foo = bar;

const foo2 = foo;
```

## prints {"mode":"minify"}: code

```
myObject.property.someProp=true;myObject.property.someProp=true;const prop=myObject.property.someProp;const test=goog.partial(NewThing.onTemplateChange,rationaleField,typeField);const foo1=goog.partial(NewThing.onTemplateChange,rationaleField,typeField);const model=model;const foo=bar;const foo2=foo;
```

## prints {"mode":"copy"}: code

```
/** @type {Object} */(myObject.property).someProp = true;
(/** @type {Object} */(myObject.property)).someProp = true;

const prop = /** @type {Object} */(myObject.property).someProp;

const test = /** @type (function (*): ?|undefined) */
      (goog.partial(NewThing.onTemplateChange, rationaleField, typeField));

const foo1 = /** @type (function (*): ?|undefined) */ (goog.partial(NewThing.onTemplateChange, rationaleField, typeField));

const model = /** @type {?{getIndex: Function}} */ (model);

const foo = /** @type {string} */
  (bar);

const foo2 = /** @type (function (*): ?|undefined) */ (foo);

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
myObject.property.someProp=!0,myObject.property.someProp=!0,myObject.property.someProp,goog.partial(NewThing.onTemplateChange,rationaleField,typeField),goog.partial(NewThing.onTemplateChange,rationaleField,typeField);let o=o;bar;
```
