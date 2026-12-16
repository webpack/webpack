## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] num[13,14] ;[14,15] name[16,22] ++/--[22,24] ;[24,25] name[26,29] name[30,31] ;[31,32] name[33,34] =[35,36] class[37,42] {[43,44] name[46,51] =[52,53] typeof[54,60] name[61,62] ;[62,63] name[65,76] ([76,77] name[77,82] )[82,83] {[84,85] this[88,92] .[92,93] name[93,98] =[99,100] name[101,106] ;[106,107] }[109,110] }[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,132] ,[132,133] name[134,135] .[135,136] name[136,140] ,[140,141] new[142,145] name[146,147] ([147,148] num[148,149] )[149,150] .[150,151] name[151,156] ,[156,157] new[158,161] name[162,163] ([163,164] num[164,165] )[165,166] .[166,167] name[167,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,10] name="prefix"
      init: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[16,25]
    expression: UpdateExpression[16,24] operator="++"
      argument: Identifier[16,22] name="prefix"
  body[2]: VariableDeclaration[26,32] kind="let"
    declarations: VariableDeclarator[30,31]
      id: Identifier[30,31] name="C"
  body[3]: ExpressionStatement[33,113]
    expression: AssignmentExpression[33,112] operator="="
      left: Identifier[33,34] name="C"
      right: ClassExpression[37,112]
        body: ClassBody[43,112]
          body[0]: PropertyDefinition[46,63]
            key: Identifier[46,51] name="field"
            value: UnaryExpression[54,62] prefix operator="typeof"
              argument: Identifier[61,62] name="C"
          body[1]: MethodDefinition[65,110] kind="constructor"
            key: Identifier[65,76] name="constructor"
            value: FunctionExpression[76,110]
              params: Identifier[77,82] name="value"
              body: BlockStatement[84,110]
                body: ExpressionStatement[88,107]
                  expression: AssignmentExpression[88,106] operator="="
                    left: MemberExpression[88,98]
                      object: ThisExpression[88,92]
                      property: Identifier[93,98] name="value"
                    right: Identifier[101,106] name="value"
  body[4]: ExpressionStatement[114,174]
    expression: CallExpression[114,173]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: Identifier[126,132] name="prefix"
      arguments[1]: MemberExpression[134,140]
        object: Identifier[134,135] name="C"
        property: Identifier[136,140] name="name"
      arguments[2]: MemberExpression[142,156]
        object: NewExpression[142,150]
          callee: Identifier[146,147] name="C"
          arguments: Literal[148,149] value=3 raw="3"
        property: Identifier[151,156] name="value"
      arguments[3]: MemberExpression[158,172]
        object: NewExpression[158,166]
          callee: Identifier[162,163] name="C"
          arguments: Literal[164,165] value=4 raw="4"
        property: Identifier[167,172] name="field"
```

## prints {"mode":"beautify"}: code

```
var prefix = 1;
prefix++;
let C;
C =
  class {
    field=typeof C;
    constructor(value) {
      this.value = value;
    }
  };
console.log(prefix, C.name, new C(3).value, new C(4).field);
```

## prints {"mode":"minify"}: code

```
var prefix=1;prefix++;let C;C=class{field=typeof C;constructor(value){this.value=value}};console.log(prefix,C.name,new C(3).value,new C(4).field);
```

## prints {"mode":"minify","module":false,"ecma":2022,"compress":{},"mangle":false}: code

```
var prefix=1;prefix++;let C=class{field=typeof C;constructor(value){this.value=value}};console.log(prefix,C.name,new C(3).value,new C(4).field);
```

## prints {"mode":"minify","module":false,"ecma":2022,"compress":{},"mangle":true}: code

```
var prefix=1;prefix++;let C=class{field=typeof C;constructor(e){this.value=e}};console.log(prefix,C.name,new C(3).value,new C(4).field);
```

## prints {"mode":"copy"}: code

```
var prefix = 1;
prefix++;
let C;
C = class {
	field = typeof C;
	constructor(value) {
		this.value = value;
	}
};
console.log(prefix, C.name, new C(3).value, new C(4).field);

```
