## tokenizes: tokens

```
export[0,6] class[7,12] name[13,23] {[24,25] name[27,33] privateId[34,40|35,40]="value" ;[40,41] name[43,49] {[50,51] privateId[52,58|53,58]="value" in[59,61] name[62,71] ([71,72] )[72,73] ;[73,74] }[75,76] }[77,78] export[79,85] default[86,93] class[94,99] name[100,112] {[113,114] name[116,122] privateId[123,129|124,129]="value" ;[129,130] name[132,138] {[139,140] privateId[141,147|142,147]="value" in[148,150] name[151,160] ([160,161] )[161,162] ;[162,163] }[164,165] }[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: ExportNamedDeclaration[0,78]
    declaration: ClassDeclaration[7,78]
      id: Identifier[13,23] name="NamedClass"
      body: ClassBody[24,78]
        body[0]: PropertyDefinition[27,41] static
          key: PrivateIdentifier[34,40] name="value"
        body[1]: StaticBlock[43,76]
          body: ExpressionStatement[52,74]
            expression: BinaryExpression[52,73] operator="in"
              left: PrivateIdentifier[52,58] name="value"
              right: CallExpression[62,73]
                callee: Identifier[62,71] name="getObject"
  body[1]: ExportDefaultDeclaration[79,167]
    declaration: ClassDeclaration[94,167]
      id: Identifier[100,112] name="DefaultClass"
      body: ClassBody[113,167]
        body[0]: PropertyDefinition[116,130] static
          key: PrivateIdentifier[123,129] name="value"
        body[1]: StaticBlock[132,165]
          body: ExpressionStatement[141,163]
            expression: BinaryExpression[141,162] operator="in"
              left: PrivateIdentifier[141,147] name="value"
              right: CallExpression[151,162]
                callee: Identifier[151,160] name="getObject"
```

## prints {"mode":"beautify"}: code

```
export class NamedClass {
  static #value;
  static {
    #value in getObject();
  }
}
export default class DefaultClass {
  static #value;
  static {
    #value in getObject();
  }
}
```

## prints {"mode":"minify"}: code

```
export class NamedClass{static#value;static{#value in getObject()}}export default class DefaultClass{static#value;static{#value in getObject()}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
export class NamedClass{static#value;static{#value in getObject()}}export default class DefaultClass{static#value;static{#value in getObject()}}
```

## prints {"mode":"copy"}: code

```
export class NamedClass {
	static #value;
	static { #value in getObject(); }
}
export default class DefaultClass {
	static #value;
	static { #value in getObject(); }
}

```
