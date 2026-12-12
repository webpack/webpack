## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] ([20,21] name[21,34] ,[34,35] name[36,54] )[54,55] =>[56,58] class[61,66] extends[67,74] name[75,80] .[80,81] name[81,90] {[91,92] name[97,103] name[104,113] =[114,115] {[116,117] }[117,118] ;[118,119] }[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body: VariableDeclaration[0,124] kind="const"
    declarations: VariableDeclarator[6,123]
      id: Identifier[6,17] name="composition"
      init: ArrowFunctionExpression[20,123] expression
        params[0]: Identifier[21,34] name="ViewComponent"
        params[1]: Identifier[36,54] name="ContainerComponent"
        body: ClassExpression[61,123]
          superClass: MemberExpression[75,90]
            object: Identifier[75,80] name="React"
            property: Identifier[81,90] name="Component"
          body: ClassBody[91,123]
            body: PropertyDefinition[97,119] static
              key: Identifier[104,113] name="propTypes"
              value: ObjectExpression[116,118]
```

## prints {"mode":"beautify"}: code

```
const composition =
  (ViewComponent, ContainerComponent) => class extends React.Component {
    static propTypes={};
  };
```

## prints {"mode":"minify"}: code

```
const composition=(ViewComponent,ContainerComponent)=>class extends React.Component{static propTypes={}};
```

## prints {"mode":"copy"}: code

```
const composition = (ViewComponent, ContainerComponent) =>
  class extends React.Component {
    static propTypes = {};
  };

```
