## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,17] .[17,18] name[18,54] .[54,55] name[55,75] .[75,76] name[76,99] .[99,100] name[100,103] ;[103,104] const[106,111] {[112,113] name[113,117] }[117,118] =[119,120] name[121,125] .[125,126] name[126,162] .[162,163] name[163,183] .[183,184] name[184,207] ;[207,208] const[210,215] {[216,217] name[217,220] :[220,221] name[221,224] }[224,225] =[226,227] name[228,232] .[232,233] name[233,269] .[269,270] name[270,290] .[290,291] name[291,314] ;[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: VariableDeclaration[0,104] kind="const"
    declarations: VariableDeclarator[6,103]
      id: Identifier[6,10] name="_id1"
      init: MemberExpression[13,103]
        object: MemberExpression[13,99]
          object: MemberExpression[13,75]
            object: MemberExpression[13,54]
              object: Identifier[13,17] name="data"
              property: Identifier[18,54] name="createTestMessageWithAReallyLongName"
            property: Identifier[55,75] name="someVeryLongProperty"
          property: Identifier[76,99] name="thisIsAlsoALongProperty"
        property: Identifier[100,103] name="_id"
  body[1]: VariableDeclaration[106,208] kind="const"
    declarations: VariableDeclarator[112,207]
      id: ObjectPattern[112,118]
        properties: Property[113,117] shorthand kind="init"
          key: Identifier[113,117] name="_id2"
          value: Identifier[113,117] name="_id2"
      init: MemberExpression[121,207]
        object: MemberExpression[121,183]
          object: MemberExpression[121,162]
            object: Identifier[121,125] name="data"
            property: Identifier[126,162] name="createTestMessageWithAReallyLongName"
          property: Identifier[163,183] name="someVeryLongProperty"
        property: Identifier[184,207] name="thisIsAlsoALongProperty"
  body[2]: VariableDeclaration[210,315] kind="const"
    declarations: VariableDeclarator[216,314]
      id: ObjectPattern[216,225]
        properties: Property[217,224] kind="init"
          key: Identifier[217,220] name="_id"
          value: Identifier[221,224] name="id3"
      init: MemberExpression[228,314]
        object: MemberExpression[228,290]
          object: MemberExpression[228,269]
            object: Identifier[228,232] name="data"
            property: Identifier[233,269] name="createTestMessageWithAReallyLongName"
          property: Identifier[270,290] name="someVeryLongProperty"
        property: Identifier[291,314] name="thisIsAlsoALongProperty"
```

## prints {"mode":"beautify"}: code

```
const _id1 =
  data.createTestMessageWithAReallyLongName.someVeryLongProperty
    .thisIsAlsoALongProperty
    ._id;

const { _id2 } =
  data.createTestMessageWithAReallyLongName.someVeryLongProperty
    .thisIsAlsoALongProperty;

const { _id: id3 } =
  data.createTestMessageWithAReallyLongName.someVeryLongProperty
    .thisIsAlsoALongProperty;
```

## prints {"mode":"minify"}: code

```
const _id1=data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty._id;const{_id2}=data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty;const{_id:id3}=data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty;
```

## prints {"mode":"copy"}: code

```
const _id1 = data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty._id;

const {_id2} = data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty;

const {_id:id3} = data.createTestMessageWithAReallyLongName.someVeryLongProperty.thisIsAlsoALongProperty;

```
