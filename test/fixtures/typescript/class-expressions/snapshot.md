## blanks: code

```
const Anonymous = class    extends Base                     {
	;       value    ;
};
const Named = class Inner {
	;                     
};

```

## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] class[18,23] extends[27,34] name[35,39] {[60,61] ;[63,64] name[71,76] ;[80,81] }[82,83] ;[83,84] const[85,90] name[91,96] =[97,98] class[99,104] name[105,110] {[111,112] ;[114,115] }[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,84] kind="const"
    declarations: VariableDeclarator[6,83]
      id: Identifier[6,15] name="Anonymous"
      init: ClassExpression[18,83]
        superClass: Identifier[35,39] name="Base"
        body: ClassBody[60,83]
          body: PropertyDefinition[71,81]
            key: Identifier[71,76] name="value"
  body[1]: VariableDeclaration[85,139] kind="const"
    declarations: VariableDeclarator[91,138]
      id: Identifier[91,96] name="Named"
      init: ClassExpression[99,138]
        id: Identifier[105,110] name="Inner"
        body: ClassBody[111,138]
```

## prints {"mode":"beautify"}: code

```
const Anonymous = class extends Base {
  value;
};
const Named = class Inner {};
```

## prints {"mode":"minify"}: code

```
const Anonymous=class extends Base{value};const Named=class Inner{};
```

## prints {"mode":"copy"}: code

```
const Anonymous = class    extends Base                     {
	;       value    ;
};
const Named = class Inner {
	;                     
};

```

## writes TypeScript's nodes: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,84] kind="const"
    declarations: VariableDeclarator[6,83]
      id: Identifier[6,15] name="Anonymous"
      init: ClassExpression[18,83]
        typeParameters: TSTypeParameterDeclaration[23,26]
          params: TSTypeParameter[24,25]
            name: Identifier[24,25] name="T"
        superClass: Identifier[35,39] name="Base"
        superTypeArguments: TSTypeParameterInstantiation[39,42]
          params: TSTypeReference[40,41]
            typeName: Identifier[40,41] name="T"
        implements: TSClassImplements[54,59]
          expression: Identifier[54,59] name="Thing"
        body: ClassBody[60,83]
          body: PropertyDefinition[63,81] optional accessibility="private"
            key: Identifier[71,76] name="value"
            typeAnnotation: TSTypeAnnotation[77,80]
              typeAnnotation: TSTypeReference[79,80]
                typeName: Identifier[79,80] name="T"
  body[1]: VariableDeclaration[85,139] kind="const"
    declarations: VariableDeclarator[91,138]
      id: Identifier[91,96] name="Named"
      init: ClassExpression[99,138]
        id: Identifier[105,110] name="Inner"
        body: ClassBody[111,138]
          body: PropertyDefinition[114,136] declare
            key: Identifier[122,127] name="field"
            typeAnnotation: TSTypeAnnotation[127,135]
              typeAnnotation: TSStringKeyword[129,135]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const Anonymous = class<T> extends Base<T> implements Thing {
  private value?: T;
};
const Named = class Inner {
  declare field: string;
};
```

## prints {"typescript":true,"mode":"minify"}: code

```
const Anonymous=class<T>extends Base<T>implements Thing{private value?:T};const Named=class Inner{declare field:string};
```
