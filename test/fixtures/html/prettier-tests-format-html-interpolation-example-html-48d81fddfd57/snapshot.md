## tokenizes: tokens

```
comment[0,62|4,59|0,4]<!-- open[62,67|63,66] text[67,543] close[543,549|545,548] text[549,550] end=550
```

## parses: tree

```
Document[0,550]
  childNodes[0]: Comment[0,62] value="interpolations in html should be treated as normal text"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[62,549] name="div" name[63,66] content[67,543] startTag[62,67] endTag[543,549]
        childNodes: Text[67,543] value="Fuga magnam facilis. Voluptatem quaerat porro.{{\n\n\nx => {\n    const hello = 'world'\n    return hello;\n}\n\n\n\n}} Magni consectetur in et molestias neque esse voluptatibus voluptas. {{  \n    \n    \n    some_variable \n\n\n\n}} Eum quia nihil nulla esse. Dolorem asperiores vero est error {{\n\n                    preserve\n\n                    invalid\n                    \n                    interpolation\n\n}} reprehenderit voluptates minus {{console.log(  short_interpolation )}} nemo."
      childNodes[1]: Text[549,550] value="\n"
```

## parses: errors

```
warning[62,67]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--interpolations in html should be treated as normal text--><div
  >Fuga magnam facilis. Voluptatem quaerat porro.{{


x => {
    const hello = 'world'
    return hello;
}



}} Magni consectetur in et molestias neque esse voluptatibus voluptas. {{  
    
    
    some_variable 



}} Eum quia nihil nulla esse. Dolorem asperiores vero est error {{

                    preserve

                    invalid
                    
                    interpolation

}} reprehenderit voluptates minus {{console.log(  short_interpolation )}} nemo.</div
>

```

## prints {"mode":"minify"}: code

```
<div>Fuga magnam facilis. Voluptatem quaerat porro.{{


x => {
    const hello = 'world'
    return hello;
}



}} Magni consectetur in et molestias neque esse voluptatibus voluptas. {{  
    
    
    some_variable 



}} Eum quia nihil nulla esse. Dolorem asperiores vero est error {{

                    preserve

                    invalid
                    
                    interpolation

}} reprehenderit voluptates minus {{console.log(  short_interpolation )}} nemo.</div>

```

## prints {"mode":"copy"}: code

```
<!--interpolations in html should be treated as normal text--><div>Fuga magnam facilis. Voluptatem quaerat porro.{{


x => {
    const hello = 'world'
    return hello;
}



}} Magni consectetur in et molestias neque esse voluptatibus voluptas. {{  
    
    
    some_variable 



}} Eum quia nihil nulla esse. Dolorem asperiores vero est error {{

                    preserve

                    invalid
                    
                    interpolation

}} reprehenderit voluptates minus {{console.log(  short_interpolation )}} nemo.</div>

```
