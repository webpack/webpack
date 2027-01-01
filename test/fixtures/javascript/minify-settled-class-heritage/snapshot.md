## tokenizes: tokens

```
try[0,3] {[4,5] var[7,10] name[11,17] =[18,19] class[20,25] extends[26,33] name[34,38] {[39,40] }[40,41] ;[41,42] }[43,44] catch[45,50] ([51,52] name[52,57] )[57,58] {[59,60] name[62,69] .[69,70] name[70,73] ([73,74] name[74,79] .[79,80] name[80,84] )[84,85] ;[85,86] }[87,88] export[90,96] var[97,100] name[101,105] =[106,107] class[108,113] {[114,115] }[115,116] ;[116,117] var[118,121] name[122,128] =[129,130] class[131,136] extends[137,144] name[145,149] {[150,151] }[151,152] ;[152,153] name[154,161] .[161,162] name[162,165] ([165,166] name[166,170] .[170,171] name[171,175] )[175,176] ;[176,177] export[179,185] var[186,189] name[190,197] =[198,199] class[200,205] {[206,207] }[207,208] ;[208,209] name[210,217] =[218,219] num[220,221] ;[221,222] try[223,226] {[227,228] var[230,233] name[234,239] =[240,241] class[242,247] extends[248,255] name[256,263] {[264,265] }[265,266] ;[266,267] }[268,269] catch[270,275] ([276,277] name[277,282] )[282,283] {[284,285] name[287,294] .[294,295] name[295,298] ([298,299] name[299,304] .[304,305] name[305,309] )[309,310] ;[310,311] }[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: TryStatement[0,88]
    block: BlockStatement[4,44]
      body: VariableDeclaration[7,42] kind="var"
        declarations: VariableDeclarator[11,41]
          id: Identifier[11,17] name="Before"
          init: ClassExpression[20,41]
            superClass: Identifier[34,38] name="Base"
            body: ClassBody[39,41]
    handler: CatchClause[45,88]
      param: Identifier[52,57] name="error"
      body: BlockStatement[59,88]
        body: ExpressionStatement[62,86]
          expression: CallExpression[62,85]
            callee: MemberExpression[62,73]
              object: Identifier[62,69] name="console"
              property: Identifier[70,73] name="log"
            arguments: MemberExpression[74,84]
              object: Identifier[74,79] name="error"
              property: Identifier[80,84] name="name"
  body[1]: ExportNamedDeclaration[90,117]
    declaration: VariableDeclaration[97,117] kind="var"
      declarations: VariableDeclarator[101,116]
        id: Identifier[101,105] name="Base"
        init: ClassExpression[108,116]
          body: ClassBody[114,116]
  body[2]: VariableDeclaration[118,153] kind="var"
    declarations: VariableDeclarator[122,152]
      id: Identifier[122,128] name="Unused"
      init: ClassExpression[131,152]
        superClass: Identifier[145,149] name="Base"
        body: ClassBody[150,152]
  body[3]: ExpressionStatement[154,177]
    expression: CallExpression[154,176]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments: MemberExpression[166,175]
        object: Identifier[166,170] name="Base"
        property: Identifier[171,175] name="name"
  body[4]: ExportNamedDeclaration[179,209]
    declaration: VariableDeclaration[186,209] kind="var"
      declarations: VariableDeclarator[190,208]
        id: Identifier[190,197] name="Changed"
        init: ClassExpression[200,208]
          body: ClassBody[206,208]
  body[5]: ExpressionStatement[210,222]
    expression: AssignmentExpression[210,221] operator="="
      left: Identifier[210,217] name="Changed"
      right: Literal[220,221] value=1 raw="1"
  body[6]: TryStatement[223,313]
    block: BlockStatement[227,269]
      body: VariableDeclaration[230,267] kind="var"
        declarations: VariableDeclarator[234,266]
          id: Identifier[234,239] name="After"
          init: ClassExpression[242,266]
            superClass: Identifier[256,263] name="Changed"
            body: ClassBody[264,266]
    handler: CatchClause[270,313]
      param: Identifier[277,282] name="error"
      body: BlockStatement[284,313]
        body: ExpressionStatement[287,311]
          expression: CallExpression[287,310]
            callee: MemberExpression[287,298]
              object: Identifier[287,294] name="console"
              property: Identifier[295,298] name="log"
            arguments: MemberExpression[299,309]
              object: Identifier[299,304] name="error"
              property: Identifier[305,309] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  var Before = class extends Base {};
} catch (error) {
  console.log(error.name);
}

export var Base = class {};
var Unused = class extends Base {};
console.log(Base.name);

export var Changed = class {};
Changed = 1;
try {
  var After = class extends Changed {};
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
try{var Before=class extends Base{}}catch(error){console.log(error.name)}export var Base=class{};var Unused=class extends Base{};console.log(Base.name);export var Changed=class{};Changed=1;try{var After=class extends Changed{}}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export var Base=class{};console.log(Base.name);export var Changed=class{};Changed=1;
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"pureConversions":false,"pure_getters":false,"keepFnames":true,"keepClassnames":true}}: code

```
try{(class extends Base{})}catch(error){console.log(error.name)}export var Base=class{};console.log(Base.name);export var Changed=class{};Changed=1;try{(class extends Changed{})}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"pureConversions":false,"pure_getters":false,"keepFnames":true,"keepClassnames":true}}: code

```
try{(class extends Base{})}catch(error){console.log(error.name)}export var Base=class{};console.log(Base.name);export var Changed=class{};Changed=1;try{(class extends Changed{})}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
try {
	var Before = class extends Base {};
} catch (error) {
	console.log(error.name);
}

export var Base = class {};
var Unused = class extends Base {};
console.log(Base.name);

export var Changed = class {};
Changed = 1;
try {
	var After = class extends Changed {};
} catch (error) {
	console.log(error.name);
}

```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false,"module":true}: code

```
try{(class extends Base{})}catch(error){console.log(error.name)}export var Base=class{};console.log(Base.name);export var Changed=class{};Changed=1;try{(class extends Changed{})}catch(error){console.log(error.name)}
```
