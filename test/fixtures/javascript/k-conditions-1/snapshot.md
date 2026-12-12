## tokenizes: tokens

```
name[0,1] ?[2,3] this[4,8] .[8,9] name[9,10] =[11,12] num[13,14] :[15,16] this[17,21] .[21,22] name[22,23] =[24,25] num[26,27] ;[27,28] function[29,37] name[38,39] ([39,40] name[40,41] )[41,42] {[43,44] name[46,47] ([47,48] )[48,49] ?[50,51] this[52,56] .[56,57] name[57,58] =[59,60] name[61,62] :[63,64] this[65,69] .[69,70] name[70,71] =[72,73] name[74,75] ;[75,76] }[77,78] class[79,84] name[85,86] extends[87,94] name[95,96] {[97,98] name[100,111] ([111,112] )[112,113] {[114,115] name[118,119] ?[120,121] this[122,126] .[126,127] name[127,128] =[129,130] num[131,132] :[133,134] this[135,139] .[139,140] name[140,141] =[142,143] num[144,145] ;[145,146] super[149,154] ([154,155] )[155,156] ;[156,157] name[160,161] ([161,162] )[162,163] ?[164,165] this[166,170] .[170,171] name[171,172] =[173,174] num[175,176] :[177,178] this[179,183] .[183,184] name[184,185] =[186,187] num[188,189] ;[189,190] }[192,193] }[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Identifier[0,1] name="x"
      consequent: AssignmentExpression[4,14] operator="="
        left: MemberExpression[4,10]
          object: ThisExpression[4,8]
          property: Identifier[9,10] name="b"
        right: Literal[13,14] value=0 raw="0"
      alternate: AssignmentExpression[17,27] operator="="
        left: MemberExpression[17,23]
          object: ThisExpression[17,21]
          property: Identifier[22,23] name="b"
        right: Literal[26,27] value=1 raw="1"
  body[1]: FunctionDeclaration[29,78]
    id: Identifier[38,39] name="f"
    params: Identifier[40,41] name="t"
    body: BlockStatement[43,78]
      body: ExpressionStatement[46,76]
        expression: ConditionalExpression[46,75]
          test: CallExpression[46,49]
            callee: Identifier[46,47] name="t"
          consequent: AssignmentExpression[52,62] operator="="
            left: MemberExpression[52,58]
              object: ThisExpression[52,56]
              property: Identifier[57,58] name="c"
            right: Identifier[61,62] name="a"
          alternate: AssignmentExpression[65,75] operator="="
            left: MemberExpression[65,71]
              object: ThisExpression[65,69]
              property: Identifier[70,71] name="c"
            right: Identifier[74,75] name="b"
  body[2]: ClassDeclaration[79,195]
    id: Identifier[85,86] name="A"
    superClass: Identifier[95,96] name="B"
    body: ClassBody[97,195]
      body: MethodDefinition[100,193] kind="constructor"
        key: Identifier[100,111] name="constructor"
        value: FunctionExpression[111,193]
          body: BlockStatement[114,193]
            body[0]: ExpressionStatement[118,146]
              expression: ConditionalExpression[118,145]
                test: Identifier[118,119] name="x"
                consequent: AssignmentExpression[122,132] operator="="
                  left: MemberExpression[122,128]
                    object: ThisExpression[122,126]
                    property: Identifier[127,128] name="d"
                  right: Literal[131,132] value=0 raw="0"
                alternate: AssignmentExpression[135,145] operator="="
                  left: MemberExpression[135,141]
                    object: ThisExpression[135,139]
                    property: Identifier[140,141] name="d"
                  right: Literal[144,145] value=1 raw="1"
            body[1]: ExpressionStatement[149,157]
              expression: CallExpression[149,156]
                callee: Super[149,154]
            body[2]: ExpressionStatement[160,190]
              expression: ConditionalExpression[160,189]
                test: CallExpression[160,163]
                  callee: Identifier[160,161] name="y"
                consequent: AssignmentExpression[166,176] operator="="
                  left: MemberExpression[166,172]
                    object: ThisExpression[166,170]
                    property: Identifier[171,172] name="e"
                  right: Literal[175,176] value=2 raw="2"
                alternate: AssignmentExpression[179,189] operator="="
                  left: MemberExpression[179,185]
                    object: ThisExpression[179,183]
                    property: Identifier[184,185] name="e"
                  right: Literal[188,189] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x ? this.b = 0 : this.b = 1;
function f(t) {
  t() ? this.c = a : this.c = b;
}
class A extends B {
  constructor() {
    x ? this.d = 0 : this.d = 1;
    super();
    y() ? this.e = 2 : this.e = 3;
  }
}
```

## prints {"mode":"minify"}: code

```
x?this.b=0:this.b=1;function f(t){t()?this.c=a:this.c=b}class A extends B{constructor(){x?this.d=0:this.d=1;super();y()?this.e=2:this.e=3}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
this.b=+!x;function f(t){this.c=t()?a:b}class A extends B{constructor(){x?this.d=0:this.d=1,super(),this.e=y()?2:3}}
```

## prints {"mode":"copy"}: code

```
x ? this.b = 0 : this.b = 1;
function f(t) {
	t() ? this.c = a : this.c = b;
}
class A extends B {
	constructor() {
		x ? this.d = 0 : this.d = 1;
		super();
		y() ? this.e = 2 : this.e = 3;
	}
}

```
