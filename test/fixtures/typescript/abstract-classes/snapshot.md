## blanks: code

```
         class Shape {
	;                       
	;                               
	;                           
	describe()         {
		return this.name;
	}
}
export          class Exported {}
export default          class {}
const after = 1;

```

## tokenizes: tokens

```
class[9,14] name[15,20] {[21,22] ;[24,25] ;[50,51] ;[84,85] name[114,122] ([122,123] )[123,124] {[133,134] return[137,143] this[144,148] .[148,149] name[149,153] ;[153,154] }[156,157] }[158,159] export[160,166] class[176,181] name[182,190] {[191,192] }[192,193] export[194,200] default[201,208] class[218,223] {[224,225] }[225,226] const[227,232] name[233,238] =[239,240] num[241,242] ;[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: ClassDeclaration[9,159]
    id: Identifier[15,20] name="Shape"
    body: ClassBody[21,159]
      body: MethodDefinition[114,157] kind="method"
        key: Identifier[114,122] name="describe"
        value: FunctionExpression[122,157]
          body: BlockStatement[133,157]
            body: ReturnStatement[137,154]
              argument: MemberExpression[144,153]
                object: ThisExpression[144,148]
                property: Identifier[149,153] name="name"
  body[1]: ExportNamedDeclaration[160,193]
    declaration: ClassDeclaration[176,193]
      id: Identifier[182,190] name="Exported"
      body: ClassBody[191,193]
  body[2]: ExportDefaultDeclaration[194,226]
    declaration: ClassDeclaration[218,226]
      body: ClassBody[224,226]
  body[3]: VariableDeclaration[227,243] kind="const"
    declarations: VariableDeclarator[233,242]
      id: Identifier[233,238] name="after"
      init: Literal[241,242] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class Shape {
  describe() {
    return this.name;
  }
}
export class Exported {}
export default class {}
const after = 1;
```

## prints {"mode":"minify"}: code

```
class Shape{describe(){return this.name}}export class Exported{}export default class{}const after=1;
```

## prints {"mode":"copy"}: code

```
         class Shape {
	;                       
	;                               
	;                           
	describe()         {
		return this.name;
	}
}
export          class Exported {}
export default          class {}
const after = 1;

```
