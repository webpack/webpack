## blanks: code

```
let a                                                                      ;
let b                                  ;
let c             ;

```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[75,76] name[77,80] name[81,82] ;[116,117] name[118,121] name[122,123] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[77,117] kind="let"
    declarations: VariableDeclarator[81,82]
      id: Identifier[81,82] name="b"
  body[2]: VariableDeclaration[118,137] kind="let"
    declarations: VariableDeclarator[122,123]
      id: Identifier[122,123] name="c"
```

## prints {"mode":"beautify"}: code

```
let a;
let b;
let c;
```

## prints {"mode":"minify"}: code

```
let a;let b;let c;
```

## prints {"mode":"copy"}: code

```
let a                                                                      ;
let b                                  ;
let c             ;

```

## writes TypeScript's nodes: tree

```
Program[0,138] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="let"
    declarations: VariableDeclarator[4,75]
      id: Identifier[4,75] name="a"
        typeAnnotation: TSTypeAnnotation[5,75]
          typeAnnotation: TSTypeQuery[7,75]
            exprName: TSImportType[14,75]
              source: Literal[21,31] value="./module" raw="\"./module\""
              options: ObjectExpression[33,74]
                properties: Property[35,72] kind="init"
                  key: Identifier[35,39] name="with"
                  value: ObjectExpression[41,72]
                    properties: Property[43,70] kind="init"
                      key: Literal[43,60] value="resolution-mode" raw="\"resolution-mode\""
                      value: Literal[62,70] value="import" raw="\"import\""
  body[1]: VariableDeclaration[77,117] kind="let"
    declarations: VariableDeclarator[81,116]
      id: Identifier[81,116] name="b"
        typeAnnotation: TSTypeAnnotation[82,116]
          typeAnnotation: TSImportType[84,116]
            source: Literal[91,101] value="./module" raw="\"./module\""
            qualifier: Identifier[103,108] name="Thing"
            typeArguments: TSTypeParameterInstantiation[108,116]
              params: TSStringKeyword[109,115]
  body[2]: VariableDeclaration[118,137] kind="let"
    declarations: VariableDeclarator[122,136]
      id: Identifier[122,136] name="c"
        typeAnnotation: TSTypeAnnotation[123,136]
          typeAnnotation: TSTypeReference[125,136]
            typeName: TSQualifiedName[125,136]
              left: TSQualifiedName[125,134]
                left: Identifier[125,126] name="A"
                right: Identifier[127,134] name="default"
              right: Identifier[135,136] name="B"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: typeof import("./module", { with: { "resolution-mode": "import" } });
let b: import("./module").Thing<string>;
let c: A.default.B;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:typeof import("./module",{with:{"resolution-mode":"import"}});let b:import("./module").Thing<string>;let c:A.default.B;
```
