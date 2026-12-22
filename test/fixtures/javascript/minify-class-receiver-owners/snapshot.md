## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,20|13,19]="global" ;[20,21] class[22,27] name[28,31] {[32,33] name[35,41] name[42,47] =[48,49] string[50,57|51,56]="class" ;[57,58] name[60,66] name[67,71] =[72,73] ([74,75] )[75,76] =>[77,79] this[80,84] .[84,85] name[85,90] ;[90,91] name[93,98] =[99,100] string[101,111|102,110]="instance" ;[111,112] name[114,118] =[119,120] ([121,122] )[122,123] =>[124,126] this[127,131] .[131,132] name[132,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,156] .[156,157] name[157,161] ([161,162] )[162,163] ,[163,164] new[165,168] name[169,172] ([172,173] )[173,174] .[174,175] name[175,179] ([179,180] )[180,181] ,[181,182] this[183,187] .[187,188] name[188,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,9] name="label"
      init: Literal[12,20] value="global" raw="\"global\""
  body[1]: ClassDeclaration[22,140]
    id: Identifier[28,31] name="Box"
    body: ClassBody[32,140]
      body[0]: PropertyDefinition[35,58] static
        key: Identifier[42,47] name="label"
        value: Literal[50,57] value="class" raw="\"class\""
      body[1]: PropertyDefinition[60,91] static
        key: Identifier[67,71] name="read"
        value: ArrowFunctionExpression[74,90] expression
          body: MemberExpression[80,90]
            object: ThisExpression[80,84]
            property: Identifier[85,90] name="label"
      body[2]: PropertyDefinition[93,112]
        key: Identifier[93,98] name="label"
        value: Literal[101,111] value="instance" raw="\"instance\""
      body[3]: PropertyDefinition[114,138]
        key: Identifier[114,118] name="read"
        value: ArrowFunctionExpression[121,137] expression
          body: MemberExpression[127,137]
            object: ThisExpression[127,131]
            property: Identifier[132,137] name="label"
  body[2]: ExpressionStatement[141,195]
    expression: CallExpression[141,194]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: CallExpression[153,163]
        callee: MemberExpression[153,161]
          object: Identifier[153,156] name="Box"
          property: Identifier[157,161] name="read"
      arguments[1]: CallExpression[165,181]
        callee: MemberExpression[165,179]
          object: NewExpression[165,174]
            callee: Identifier[169,172] name="Box"
          property: Identifier[175,179] name="read"
      arguments[2]: MemberExpression[183,193]
        object: ThisExpression[183,187]
        property: Identifier[188,193] name="label"
```

## prints {"mode":"beautify"}: code

```
var label = "global";
class Box {
  static label="class";
  static read=() => this.label;
  label="instance";
  read=() => this.label;
}
console.log(Box.read(), (new Box()).read(), this.label);
```

## prints {"mode":"minify"}: code

```
var label="global";class Box{static label="class";static read=()=>this.label;label="instance";read=()=>this.label}console.log(Box.read(),(new Box).read(),this.label);
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
var label="global";class Box{static label="class";static read=()=>this.label;label="instance";read=()=>this.label}console.log(Box.read(),(new Box).read(),this.label);
```

## prints {"mode":"copy"}: code

```
var label = "global";
class Box {
	static label = "class";
	static read = () => this.label;
	label = "instance";
	read = () => this.label;
}
console.log(Box.read(), new Box().read(), this.label);

```
